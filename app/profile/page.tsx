'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase, isDemoMode } from '@/lib/supabase';
import { User, Mail, Phone, MapPin, Save, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const ProfilePage = () => {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();
        setProfile(data || { id: user.id, email: user.email, full_name: '', phone: '' });
      } else {
        // Smart Demo Mode Check
        const isDemoSession = localStorage.getItem('vimla_demo_user') === 'true';
        if (isDemoSession) {
          setProfile({
            id: 'demo-user-123',
            email: 'chef@vimla.com',
            full_name: 'Demo Chef',
            phone: '+91 99887 76655'
          });
        } else {
          router.push('/login');
          return;
        }
      }
      setLoading(false);
    };
    fetchProfile();
  }, [router]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdating(true);
    
    // Smart Demo Mode Check
    const isDemoSession = localStorage.getItem('vimla_demo_user') === 'true';
    if (isDemoSession || isDemoMode) {
      setTimeout(() => {
        alert('🎉 Profile updated successfully! (Demo Mode)');
        setUpdating(false);
      }, 1000);
      return;
    }

    const { error } = await supabase
      .from('profiles')
      .upsert(profile);
    
    if (!error) {
      alert('Profile updated successfully!');
    }
    setUpdating(false);
  };

  if (loading) return <div className="min-h-screen pt-32 text-center text-charcoal font-black">Loading Account...</div>;

  return (
    <div className="min-h-screen pt-32 pb-20 bg-gray-50/50">
      <div className="max-w-4xl mx-auto px-4">
        <header className="mb-12">
          <h1 className="text-4xl font-black font-outfit text-charcoal mb-2">My <span className="text-primary">Account</span></h1>
          <p className="text-charcoal/60 font-medium">Manage your profile and delivery preferences.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 text-center">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                <User size={40} />
              </div>
              <h3 className="text-xl font-black font-outfit text-charcoal">{profile?.full_name || 'Gourmet Member'}</h3>
              <p className="text-sm text-charcoal/40 font-bold uppercase tracking-widest mt-1">VIMLA Gold Status</p>
            </div>
            
            <div className="bg-charcoal p-8 rounded-[40px] text-white space-y-4">
               <div className="flex items-center gap-3">
                  <Shield className="text-secondary" size={20} />
                  <p className="text-sm font-bold">Secure Account</p>
               </div>
               <p className="text-xs text-white/60">Your data is encrypted and managed according to VIMLA brand standards.</p>
            </div>
          </div>

          {/* Main Form */}
          <div className="md:col-span-2">
            <form onSubmit={handleUpdate} className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 space-y-8">
              <div className="grid grid-cols-1 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-charcoal/40 uppercase tracking-widest ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/20" size={18} />
                    <input 
                      type="text" 
                      value={profile?.full_name || ''} 
                      onChange={(e) => setProfile({...profile, full_name: e.target.value})}
                      className="w-full pl-12 pr-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-4 focus:ring-primary/5 transition-all outline-none font-medium text-charcoal"
                      placeholder="Enter your name"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-charcoal/40 uppercase tracking-widest ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/20" size={18} />
                    <input 
                      type="email" 
                      disabled
                      value={profile?.email || ''} 
                      className="w-full pl-12 pr-6 py-4 rounded-2xl bg-gray-100 border-none opacity-60 cursor-not-allowed font-medium text-charcoal"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-charcoal/40 uppercase tracking-widest ml-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/20" size={18} />
                    <input 
                      type="tel" 
                      value={profile?.phone || ''} 
                      onChange={(e) => setProfile({...profile, phone: e.target.value})}
                      className="w-full pl-12 pr-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-4 focus:ring-primary/5 transition-all outline-none font-medium text-charcoal"
                      placeholder="+91 00000 00000"
                    />
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={updating}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                {updating ? 'Saving...' : <><Save size={18}/> Save Changes</>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
