'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { ShoppingBag, ChevronRight, Clock, MapPin, CheckCircle2, Truck, Soup } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const OrdersPage = () => {
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from('orders')
          .select(`
            id, total_amount, status, delivery_address, created_at,
            order_items ( quantity, price, dish_id )
          `)
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });
        setOrders(data || []);
      } else {
        // Smart Demo Mode Check
        const isDemoSession = localStorage.getItem('vimla_demo_user') === 'true';
        if (isDemoSession) {
          setOrders([
            {
              id: 'DEMO-88291-ORD',
              total_amount: 1450.00,
              status: 'out_for_delivery',
              delivery_address: '123 Royal Palace Gardens, Jaipur, RJ',
              created_at: new Date(Date.now() - 3600000).toISOString()
            },
            {
              id: 'DEMO-77123-ORD',
              total_amount: 890.50,
              status: 'delivered',
              delivery_address: 'Flat 402, Skyline Residency, Mumbai, MH',
              created_at: new Date(Date.now() - 86400000).toISOString()
            }
          ]);
        } else {
          router.push('/login');
          return;
        }
      }
      setLoading(false);
    };
    fetchOrders();
  }, [router]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'text-secondary bg-secondary/10';
      case 'out_for_delivery': return 'text-primary bg-primary/10';
      case 'preparing': return 'text-blue-600 bg-blue-50';
      default: return 'text-charcoal/60 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <CheckCircle2 size={16} />;
      case 'out_for_delivery': return <Truck size={16} />;
      case 'preparing': return <Soup size={16} />;
      default: return <Clock size={16} />;
    }
  };

  if (loading) return <div className="min-h-screen pt-32 text-center text-charcoal font-black">Loading History...</div>;

  return (
    <div className="min-h-screen pt-32 pb-20 bg-gray-50/50">
      <div className="max-w-4xl mx-auto px-4">
        <header className="mb-12 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-black font-outfit text-charcoal mb-2">My <span className="text-primary">Orders</span></h1>
            <p className="text-charcoal/60 font-medium">Track your gourmet feast in real-time.</p>
          </div>
          <div className="bg-white px-6 py-4 rounded-3xl shadow-sm border border-gray-100 hidden sm:block">
            <p className="text-xs font-black text-charcoal/30 uppercase tracking-widest mb-1">Total Orders</p>
            <p className="text-xl font-black text-charcoal font-outfit">{orders.length}</p>
          </div>
        </header>

        {orders.length > 0 ? (
          <div className="space-y-8">
            {orders.map((order) => (
              <motion.div 
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden group hover:shadow-xl hover:shadow-charcoal/5 transition-all duration-500"
              >
                <div className="p-8">
                  <div className="flex flex-col md:flex-row justify-between gap-6 md:items-center mb-8">
                    <div className="flex items-center gap-6">
                       <div className="w-16 h-16 bg-gray-50 rounded-3xl flex items-center justify-center text-charcoal/20">
                          <ShoppingBag size={24} />
                       </div>
                       <div>
                          <p className="text-xs font-black text-charcoal/30 uppercase tracking-widest mb-1">Order ID</p>
                          <p className="text-lg font-black text-charcoal font-outfit truncate max-w-[150px] md:max-w-xs">{order.id.split('-')[0].toUpperCase()}</p>
                       </div>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-4">
                       <div className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest ${getStatusColor(order.status)}`}>
                          {getStatusIcon(order.status)}
                          <span>{order.status.replace(/_/g, ' ')}</span>
                       </div>
                       <div className="bg-charcoal px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest text-white shadow-lg shadow-charcoal/20">
                          ₹{order.total_amount.toFixed(2)}
                       </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-gray-50">
                     <div className="space-y-4">
                        <div className="flex items-start gap-3">
                           <Clock className="text-charcoal/20 shrink-0 mt-1" size={18} />
                           <div>
                              <p className="text-xs font-black text-charcoal/30 uppercase tracking-widest">Ordered On</p>
                              <p className="font-bold text-charcoal">{new Date(order.created_at).toLocaleDateString('en-IN', { dateStyle: 'medium' })} at {new Date(order.created_at).toLocaleTimeString('en-IN', { timeStyle: 'short' })}</p>
                           </div>
                        </div>
                        <div className="flex items-start gap-3">
                           <MapPin className="text-charcoal/20 shrink-0 mt-1" size={18} />
                           <div>
                              <p className="text-xs font-black text-charcoal/30 uppercase tracking-widest">Delivery Address</p>
                              <p className="font-bold text-charcoal leading-relaxed">{order.delivery_address}</p>
                           </div>
                        </div>
                     </div>
                     <div className="flex items-end justify-end">
                        <button className="flex items-center gap-2 text-charcoal font-black text-sm group-hover:text-primary transition-colors">
                           <span>View Order Details</span>
                           <ChevronRight size={18} />
                        </button>
                     </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-white rounded-[50px] border border-dashed border-gray-200">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8 text-gray-300">
              <ShoppingBag size={32} />
            </div>
            <h3 className="text-2xl font-black font-outfit text-charcoal mb-4">No orders yet</h3>
            <p className="text-charcoal/40 font-medium mb-10 max-w-sm mx-auto">Your journey of flavor starts with the first bite. Explore our menu to place your first order.</p>
            <a href="/menu" className="btn-primary inline-flex items-center gap-2">Explore Menu</a>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;
