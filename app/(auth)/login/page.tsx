'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, ArrowLeft } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const LoginPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Smart Demo Mode: Bypass if using placeholder keys
    if (supabase.auth.signInWithPassword.toString().includes('placeholder')) {
      setTimeout(() => {
        router.push('/');
        router.refresh();
      }, 1000);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      router.push('/');
      router.refresh();
    }
  };

  const handleGuestLogin = () => {
    setLoading(true);
    // Persist demo state for Navbar/Profile to pick up
    localStorage.setItem('vimla_demo_user', 'true');
    setTimeout(() => {
      router.push('/');
      router.refresh();
      window.location.reload(); // Ensure all components pick up the new local storage state
    }, 800);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white p-8 md:p-12 rounded-[40px] shadow-2xl shadow-charcoal/5 border border-gray-100"
      >
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center text-charcoal/40 hover:text-primary font-bold text-sm mb-8 transition-colors">
            <ArrowLeft size={16} className="mr-2" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-black font-outfit text-charcoal mb-3">Welcome <span className="text-primary">Back</span></h1>
          <p className="text-charcoal/60 font-medium">Log in to track your cravings.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          {error && (
            <div className="bg-primary/10 border border-primary/20 text-primary p-4 rounded-xl text-sm font-bold">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-bold text-charcoal/70 flex items-center gap-2 px-1">
              <Mail size={16} className="text-primary" />
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-4 rounded-2xl border border-gray-100 focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-medium"
              placeholder="chef@vimla.com"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-charcoal/70 flex items-center gap-2 px-1">
              <Lock size={16} className="text-secondary" />
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-4 rounded-2xl border border-gray-100 focus:border-secondary focus:ring-4 focus:ring-secondary/5 outline-none transition-all font-medium"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-4 mt-4 flex items-center justify-center space-x-2"
          >
            {loading ? 'Authenticating...' : (
              <>
                <LogIn size={20} />
                <span>Sign In</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleGuestLogin}
            disabled={loading}
            className="w-full py-4 mt-2 flex items-center justify-center space-x-2 text-charcoal/40 hover:text-charcoal font-bold text-sm transition-colors border-2 border-dashed border-gray-100 rounded-2xl hover:border-gray-200"
          >
            <span>Continue as Guest Chef</span>
          </button>
        </form>

        <p className="text-center mt-10 text-charcoal/60 font-medium">
          New to VIMLA?{' '}
          <Link href="/signup" className="text-primary font-black hover:underline">
            Create an Account
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default LoginPage;
