'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle, Package, ArrowRight, Home, ShoppingBag, Truck, Utensils, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const STEPS = [
  { id: 'confirmed', label: 'Order Confirmed', icon: CheckCircle, color: 'bg-green-500' },
  { id: 'preparing', label: 'Chef is Preparing', icon: Utensils, color: 'bg-primary' },
  { id: 'delivery', label: 'Out for Delivery', icon: Truck, color: 'bg-secondary' },
  { id: 'delivered', label: 'Delivered', icon: Package, color: 'bg-charcoal' },
];

const OrderSuccessContent = () => {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('id');
  const [currentStep, setCurrentStep] = useState(1); // Simulate progress

  useEffect(() => {
    const timer = setTimeout(() => setCurrentStep(2), 5000); // Move to preparing after 5s
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Success Message */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-10 md:p-16 rounded-[60px] shadow-2xl shadow-charcoal/5 border border-gray-50 flex flex-col items-center text-center"
          >
            <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mb-8 text-primary">
              <CheckCircle size={40} />
            </div>
            <h1 className="text-5xl font-black font-outfit text-charcoal mb-4">You're all <span className="text-primary">set</span>!</h1>
            <p className="text-charcoal/60 font-medium mb-12 max-w-md">
              Order <span className="text-charcoal font-black">#{orderId?.split('-')[0].toUpperCase() || 'VML-772'}</span> is being handled with care by our master chefs.
            </p>

            {/* Tracking Progress Bar */}
            <div className="w-full space-y-12 mb-12 relative">
               <div className="flex justify-between relative z-10">
                  {STEPS.map((step, idx) => {
                    const Icon = step.icon;
                    const isActive = idx <= currentStep;
                    return (
                      <div key={step.id} className="flex flex-col items-center gap-3">
                         <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-700 ${
                           isActive ? `${step.color} text-white shadow-lg` : 'bg-gray-100 text-gray-300'
                         }`}>
                            <Icon size={24} />
                         </div>
                         <p className={`text-[10px] font-black uppercase tracking-widest ${isActive ? 'text-charcoal' : 'text-gray-300'}`}>
                            {step.label}
                         </p>
                      </div>
                    );
                  })}
               </div>
               {/* Background Line */}
               <div className="absolute top-7 left-0 right-0 h-1 bg-gray-100 -z-0"></div>
               {/* Progress Line */}
               <motion.div 
                 initial={{ width: '0%' }}
                 animate={{ width: `${(currentStep / (STEPS.length - 1)) * 100}%` }}
                 className="absolute top-7 left-0 h-1 bg-primary -z-0 transition-all duration-1000"
               ></motion.div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <Link href="/orders" className="btn-primary flex-1 flex items-center justify-center gap-2">
                <ShoppingBag size={20} />
                <span>Track in My Orders</span>
              </Link>
              <Link href="/" className="btn-secondary flex-1 flex items-center justify-center gap-2">
                <Home size={20} />
                <span>Back to Home</span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Brand Side Card */}
        <div className="lg:col-span-1 space-y-8">
           <div className="bg-charcoal p-10 rounded-[50px] text-white">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} className="text-secondary fill-secondary" />)}
              </div>
              <h3 className="text-2xl font-black font-outfit mb-4">Gourmet Quality <br/>Guaranteed.</h3>
              <p className="text-white/60 font-medium text-sm leading-relaxed mb-8">Every VIMLA meal is prepared using top-grade ingredients and vacuum-sealed for maximum freshness during transit.</p>
              <div className="bg-white/10 p-4 rounded-3xl flex items-center gap-3">
                 <div className="bg-secondary p-2 rounded-xl text-charcoal">
                    <Utensils size={18} />
                 </div>
                 <span className="text-xs font-black uppercase tracking-widest">100% Pure Vegetarian</span>
              </div>
           </div>

           <div className="bg-secondary/10 p-10 rounded-[50px] border border-secondary/20">
              <p className="text-sm font-black text-charcoal mb-4 uppercase tracking-widest">Need Help?</p>
              <p className="text-charcoal/60 font-medium text-sm mb-6">Our brand concierge is available 24/7 for any order queries.</p>
              <button className="text-primary font-black flex items-center gap-2">
                 <span>Chat with VIMLA Support</span>
                 <ArrowRight size={18} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

const OrderSuccessPage = () => {
  return (
    <div className="bg-white-pure min-h-screen">
      <Suspense fallback={<div className="text-center py-32 text-charcoal font-black">Initializing Tracking...</div>}>
        <OrderSuccessContent />
      </Suspense>
    </div>
  );
};

export default OrderSuccessPage;
