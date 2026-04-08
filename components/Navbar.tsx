'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, User, Menu, X, LogOut, UtensilsCrossed, History } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/useCartStore';
import { supabase } from '@/lib/supabase';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const pathname = usePathname();
  const itemCount = useCartStore((state) => state.getTotalItems());

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUser(user);
      } else {
        // Smart Demo Check
        const isDemo = localStorage.getItem('vimla_demo_user') === 'true';
        if (isDemo) {
          setUser({
            email: 'chef@vimla.com',
            user_metadata: { full_name: 'Demo Chef' }
          });
        }
      }
    };
    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user);
      } else {
        const isDemo = localStorage.getItem('vimla_demo_user') === 'true';
        if (isDemo) {
          setUser({
            email: 'chef@vimla.com',
            user_metadata: { full_name: 'Demo Chef' }
          });
        } else {
          setUser(null);
        }
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    localStorage.removeItem('vimla_demo_user');
    await supabase.auth.signOut();
    setUser(null);
    window.location.href = '/';
  };

  const navLinks = [
    { name: 'Menu', href: '/menu' },
    { name: 'Franchise', href: '/inquiries' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group shrink-0">
            <div className="bg-primary p-2 rounded-xl text-white group-hover:rotate-12 transition-transform">
              <UtensilsCrossed size={24} />
            </div>
            <span className="text-2xl font-outfit font-black tracking-tight text-charcoal">
              VIMLA<span className="text-primary">CLOUD</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-bold tracking-widest uppercase transition-colors hover:text-primary ${
                  pathname === link.href ? 'text-primary' : 'text-charcoal/60'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {user && (
              <Link
                href="/orders"
                className={`text-sm font-bold tracking-widest uppercase transition-colors hover:text-primary ${
                  pathname === '/orders' ? 'text-primary' : 'text-charcoal/60'
                }`}
              >
                My Orders
              </Link>
            )}
          </div>

          {/* Icons & Actions */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/checkout" className="relative group">
              <div className="bg-primary/5 p-3 rounded-2xl group-hover:bg-primary/10 transition-colors">
                <ShoppingBag size={22} className="text-primary" />
              </div>
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-charcoal text-white text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-white ring-4 ring-primary/5 animate-in zoom-in">
                  {itemCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center space-x-4">
                <Link href="/profile" className="flex items-center space-x-2 bg-charcoal text-white px-6 py-2.5 rounded-full text-xs font-black tracking-widest uppercase hover:bg-primary transition-all">
                  <User size={16} />
                  <span>Account</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2.5 text-charcoal/40 hover:text-primary transition-colors"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <Link href="/login" className="text-sm font-bold text-charcoal hover:text-primary transition-colors tracking-widest uppercase border-b-2 border-transparent hover:border-primary">
                Login
              </Link>
            )}
          </div>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center space-x-4">
            <Link href="/checkout" className="relative">
              <ShoppingBag size={24} className="text-primary" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-charcoal text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="text-charcoal p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-50 overflow-hidden"
          >
            <div className="px-4 pt-6 pb-12 space-y-6">
              <Link href="/menu" onClick={() => setIsOpen(false)} className="block text-3xl font-black font-outfit text-charcoal">The Menu</Link>
              <Link href="/inquiries" onClick={() => setIsOpen(false)} className="block text-3xl font-black font-outfit text-charcoal">Franchise</Link>
              
              {user ? (
                <>
                  <Link href="/orders" onClick={() => setIsOpen(false)} className="flex items-center gap-3 text-2xl font-black font-outfit text-charcoal">
                    <History size={24} className="text-primary" />
                    <span>My Orders</span>
                  </Link>
                  <Link href="/profile" onClick={() => setIsOpen(false)} className="flex items-center gap-3 text-2xl font-black font-outfit text-charcoal">
                    <User size={24} className="text-primary" />
                    <span>My Account</span>
                  </Link>
                  <button 
                    onClick={() => { handleLogout(); setIsOpen(false); }}
                    className="flex items-center gap-3 text-2xl font-black font-outfit text-primary"
                  >
                    <LogOut size={24} />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <Link href="/login" onClick={() => setIsOpen(false)} className="block text-3xl font-black font-outfit text-primary">Login / Sign Up</Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
