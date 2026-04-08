'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, CreditCard } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import OrderForm from '@/components/OrderForm';

const CheckoutPage = () => {
  const { items, updateQuantity, removeItem, getTotalPrice, getTotalItems } = useCartStore();
  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-[40px] shadow-2xl shadow-charcoal/5 max-w-2xl mx-auto"
        >
          <div className="bg-gray-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
            <ShoppingBag className="text-gray-300" size={40} />
          </div>
          <h2 className="text-3xl font-black font-outfit text-charcoal mb-4">Your cart is empty</h2>
          <p className="text-charcoal/60 mb-10 font-medium text-lg leading-relaxed">
            Looks like you haven't added anything yet. Delicious flavors are waiting for you in our menu!
          </p>
          <Link href="/menu" className="btn-primary">
            Explore Our Menu
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-center space-x-4 mb-12">
        <Link href="/menu" className="p-3 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow">
          <ArrowLeft size={20} className="text-charcoal" />
        </Link>
        <div>
          <h1 className="text-4xl font-black font-outfit text-charcoal">Checkout</h1>
          <p className="text-charcoal/60 font-medium">Review your order and supply delivery details.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Cart Items Summary */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-black font-outfit text-charcoal mb-8">Your Items</h2>
            <div className="space-y-6">
              <AnimatePresence mode="popLayout">
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex items-center gap-6 pb-6 border-b border-gray-50 last:border-0 last:pb-0"
                  >
                    <div className="relative h-24 w-24 rounded-2xl overflow-hidden flex-shrink-0">
                      <Image
                        src={item.image_url}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-grow">
                      <h3 className="font-black text-charcoal text-lg mb-1">{item.name}</h3>
                      <p className="text-primary font-bold text-sm">₹{item.price.toFixed(2)}</p>
                      
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center bg-gray-50 rounded-xl px-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-2 text-charcoal/40 hover:text-primary transition-colors"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="w-8 text-center font-black text-charcoal">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 text-charcoal/40 hover:text-primary transition-colors"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-2 text-gray-300 hover:text-primary transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
          
          <div className="bg-secondary/10 p-6 rounded-3xl border border-secondary/20 flex items-start gap-4">
            <div className="bg-secondary p-3 rounded-2xl">
              <CreditCard className="text-charcoal" />
            </div>
            <div>
              <p className="font-black text-charcoal mb-1">Flash Deal Applied!</p>
              <p className="text-sm font-medium text-charcoal/60">Free delivery on orders above ₹500. You saved ₹40.00!</p>
            </div>
          </div>
        </div>

        {/* Order Form */}
        <div className="lg:col-span-5">
          <div className="bg-white p-8 rounded-3xl shadow-2xl shadow-charcoal/5 border border-gray-100">
            <h2 className="text-xl font-black font-outfit text-charcoal mb-8">Delivery Details</h2>
            <OrderForm />
            
            <div className="mt-8 pt-8 border-t border-gray-100 space-y-4">
              <div className="flex justify-between text-charcoal/60 font-medium">
                <span>Subtotal ({totalItems} items)</span>
                <span>₹{totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-charcoal/60 font-medium">
                <span>Delivery Fee</span>
                <span className="text-secondary font-black">FREE</span>
              </div>
              <div className="flex justify-between text-2xl font-black font-outfit text-charcoal pt-2">
                <span>Total</span>
                <span className="text-primary">₹{totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
