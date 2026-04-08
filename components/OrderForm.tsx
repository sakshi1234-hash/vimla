'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { User, Phone, MapPin, MessageSquare, CreditCard, Clock, Star } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

const orderSchema = z.object({
  customerName: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  address: z.string().min(10, 'Please provide a complete delivery address'),
  deliveryTime: z.string().min(1, 'Please select a delivery time'),
  couponCode: z.string().optional(),
  specialInstructions: z.string().optional(),
  paymentMethod: z.enum(['cod', 'online'], {
    message: 'Please select a payment method',
  }),
});

type OrderFormData = z.infer<typeof orderSchema>;

const OrderForm = () => {
  const router = useRouter();
  const { items, getTotalPrice, clearCart, setLastOrderId } = useCartStore();
  const [discount, setDiscount] = React.useState(0);
  const [appliedCode, setAppliedCode] = React.useState('');
  
  const basePrice = getTotalPrice();
  const finalPrice = basePrice - discount;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<OrderFormData>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      paymentMethod: 'cod',
      deliveryTime: 'Fastest (20-30 mins)',
    },
  });

  const coupon = watch('couponCode');

  const applyCoupon = () => {
    if (coupon?.toUpperCase() === 'SUNDAYROYAL') {
      setDiscount(basePrice * 0.20);
      setAppliedCode('SUNDAYROYAL (-20%)');
    } else if (coupon?.toUpperCase() === 'VIMLAFEST') {
      setDiscount(basePrice * 0.15);
      setAppliedCode('VIMLAFEST (-15%)');
    } else {
      alert('Invalid coupon code');
      setDiscount(0);
      setAppliedCode('');
    }
  };

  const onSubmit = async (data: OrderFormData) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();

      // 1. Create the order
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: user?.id || null,
          total_amount: finalPrice,
          delivery_address: data.address,
          contact_phone: data.phone,
          customer_name: data.customerName,
          delivery_time: data.deliveryTime,
          special_instructions: data.specialInstructions + (appliedCode ? ` [Discount: ${appliedCode}]` : ''),
          status: 'pending',
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // 2. Create order items
      const orderItems = items.map((item) => ({
        order_id: order.id,
        dish_id: item.id,
        quantity: item.quantity,
        price: item.price,
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) throw itemsError;

      // 3. Success!
      setLastOrderId(order.id);
      clearCart();
      router.push(`/order-success?id=${order.id}`);
    } catch (error: any) {
      console.error('Order submission failed:', error.message);
      alert('Failed to place order. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-charcoal/70 flex items-center gap-2">
            <User size={16} className="text-primary" />
            Full Name
          </label>
          <input
            {...register('customerName')}
            className={`w-full px-4 py-3 rounded-xl border border-gray-100 focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all outline-none ${
              errors.customerName ? 'border-primary ring-2 ring-primary/10' : ''
            }`}
            placeholder="John Doe"
          />
          {errors.customerName && (
            <p className="text-primary text-xs font-bold">{errors.customerName.message}</p>
          )}
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-charcoal/70 flex items-center gap-2">
            <Phone size={16} className="text-secondary" />
            Phone Number
          </label>
          <input
            {...register('phone')}
            className={`w-full px-4 py-3 rounded-xl border border-gray-100 focus:border-secondary focus:ring-2 focus:ring-secondary/10 transition-all outline-none ${
              errors.phone ? 'border-secondary ring-2 ring-secondary/10' : ''
            }`}
            placeholder="+91 9876543210"
          />
          {errors.phone && (
            <p className="text-secondary text-xs font-bold">{errors.phone.message}</p>
          )}
        </div>
      </div>

      {/* Address */}
      <div className="space-y-2">
        <label className="text-sm font-bold text-charcoal/70 flex items-center gap-2">
          <MapPin size={16} className="text-primary" />
          Delivery Address
        </label>
        <textarea
          {...register('address')}
          rows={3}
          className={`w-full px-4 py-3 rounded-xl border border-gray-100 focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all outline-none resize-none ${
            errors.address ? 'border-primary ring-2 ring-primary/10' : ''
          }`}
          placeholder="Flat 402, Sunshine Residency, Main Road, City"
        />
        {errors.address && (
          <p className="text-primary text-xs font-bold">{errors.address.message}</p>
        )}
      </div>

      {/* Delivery Time Selection */}
      <div className="space-y-2">
        <label className="text-sm font-bold text-charcoal/70 flex items-center gap-2">
          <Clock size={16} className="text-secondary" />
          Preferred Delivery Time
        </label>
        <select
          {...register('deliveryTime')}
          className="w-full px-4 py-3 rounded-xl border border-gray-100 focus:border-secondary focus:ring-2 focus:ring-secondary/10 transition-all outline-none bg-white font-medium"
        >
          <option value="Fastest (20-30 mins)">Fastest (20-30 mins)</option>
          <option value="In 45 Minutes">In 45 Minutes</option>
          <option value="In 1 Hour">In 1 Hour</option>
          <option value="Scheduled for Later">Scheduled for Later</option>
        </select>
      </div>

      {/* Special Instructions */}
      <div className="space-y-2">
        <label className="text-sm font-bold text-charcoal/70 flex items-center gap-2">
          <MessageSquare size={16} className="text-secondary" />
          Special Instructions (Optional)
        </label>
        <textarea
          {...register('specialInstructions')}
          rows={2}
          className="w-full px-4 py-3 rounded-xl border border-gray-100 focus:border-secondary focus:ring-2 focus:ring-secondary/10 transition-all outline-none resize-none"
          placeholder="Extra spicy, no onions, etc."
        />
      </div>

      {/* Payment Method */}
      <div className="space-y-3">
        <label className="text-sm font-bold text-charcoal/70 flex items-center gap-2">
          <CreditCard size={16} className="text-primary" />
          Payment Method
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className="relative group cursor-pointer">
            <input
              type="radio"
              value="cod"
              {...register('paymentMethod')}
              className="peer sr-only"
            />
            <div className="p-4 rounded-xl border border-gray-100 bg-white peer-checked:border-primary peer-checked:bg-primary/5 transition-all text-center">
              <span className="text-sm font-bold text-charcoal peer-checked:text-primary">Cash on Delivery</span>
            </div>
          </label>
          <label className="relative group cursor-pointer">
            <input
              type="radio"
              value="online"
              {...register('paymentMethod')}
              className="peer sr-only"
            />
            <div className="p-4 rounded-xl border border-gray-100 bg-white peer-checked:border-primary peer-checked:bg-primary/5 transition-all text-center">
              <span className="text-sm font-bold text-charcoal peer-checked:text-primary">Pay Online</span>
            </div>
          </label>
        </div>
      </div>

      {/* Coupon Code */}
      <div className="space-y-4 bg-gray-50 p-6 rounded-2xl border border-gray-100">
        <label className="text-sm font-bold text-charcoal/70 flex items-center gap-2">
          <Star size={16} className="text-secondary" />
          Have a Coupon?
        </label>
        <div className="flex gap-2">
          <input
            {...register('couponCode')}
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:border-primary outline-none transition-all uppercase font-black"
            placeholder="E.G. VIMLAFEST"
          />
          <button 
            type="button"
            onClick={applyCoupon}
            className="bg-charcoal text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-primary transition-all"
          >
            Apply
          </button>
        </div>
        {discount > 0 && (
          <div className="flex justify-between items-center text-secondary">
             <p className="text-xs font-black uppercase tracking-widest">Discount Applied: {appliedCode}</p>
             <p className="font-black">-₹{discount.toFixed(2)}</p>
          </div>
        )}
      </div>

      {/* Submit Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={isSubmitting || items.length === 0}
        className="w-full bg-primary text-white py-4 rounded-xl font-black text-lg shadow-xl shadow-primary/20 hover:shadow-primary/30 disabled:opacity-50 disabled:grayscale transition-all mt-4"
      >
        {isSubmitting ? 'Placing Order...' : `Confirm Order - ₹${finalPrice.toFixed(2)}`}
      </motion.button>
    </form>
  );
};

export default OrderForm;
