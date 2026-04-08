'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Mail, Lock, UserPlus, ArrowLeft, User } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const SignupPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Smart Demo Mode: Success simulation
    if (supabase.auth.signUp.toString().includes('placeholder')) {
      setTimeout(() => {
        alert('🎉 Success! (Demo Mode) Redirecting to login...');
        router.push('/login');
      }, 1500);
      return;
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      alert('Success! Please check your email for verification.');
      router.push('/login');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white p-8 md:p-12 rounded-[40px] shadow-2xl shadow-charcoal/5 border border-gray-100"
      >
        <div className="text-center mb-10">
          <Link href="/login" className="inline-flex items-center text-charcoal/40 hover:text-primary font-bold text-sm mb-8 transition-colors">
            <ArrowLeft size={16} className="mr-2" />
            Back to Login
          </Link>
          <h1 className="text-4xl font-black font-outfit text-charcoal mb-3">Join <span className="text-primary">VIMLA</span></h1>
          <p className="text-charcoal/60 font-medium">Create an account for premium delivery.</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-6">
          {error && (
            <div className="bg-primary/10 border border-primary/20 text-primary p-4 rounded-xl text-sm font-bold">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-bold text-charcoal/70 flex items-center gap-2 px-1">
              <User size={16} className="text-primary" />
              Full Name
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-5 py-4 rounded-2xl border border-gray-100 focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-medium"
              placeholder="Chef Gordon"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-charcoal/70 flex items-center gap-2 px-1">
              <Mail size={16} className="text-secondary" />
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-4 rounded-2xl border border-gray-100 focus:border-secondary focus:ring-4 focus:ring-secondary/5 outline-none transition-all font-medium"
              placeholder="chef@vimla.com"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-charcoal/70 flex items-center gap-2 px-1">
              <Lock size={16} className="text-primary" />
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-4 rounded-2xl border border-gray-100 focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-medium"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-secondary py-4 mt-4 flex items-center justify-center space-x-2"
          >
            {loading ? 'Processing...' : (
              <>
                <UserPlus size={20} />
                <span>Create Account</span>
              </>
            )}
          </button>
        </form>

        <p className="text-center mt-10 text-charcoal/60 font-medium">
          Already have an account?{' '}
          <Link href="/login" className="text-primary font-black hover:underline">
            Login Instead
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default SignupPage;
