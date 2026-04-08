import React from 'react';
import InquiryForm from '@/components/InquiryForm';
import { Mail, Phone, MapPin, Globe, UtensilsCrossed } from 'lucide-react';

const InquiriesPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Info Column */}
        <div className="lg:col-span-5 space-y-12">
          <div className="space-y-4">
            <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
              <UtensilsCrossed className="text-primary" size={32} />
            </div>
            <h1 className="text-5xl font-black font-outfit text-charcoal">Get in <span className="text-primary">Touch</span></h1>
            <p className="text-xl text-charcoal/60 font-medium leading-relaxed">
              Have questions about our menu or interested in starting your own VIMLA franchise? We're here to help you taste success.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mt-1">
                <Mail className="text-primary" size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-charcoal/40 uppercase tracking-widest mb-1">Email Us</p>
                <p className="text-lg font-black text-charcoal font-outfit">hello@vimla-cloud.com</p>
                <p className="text-charcoal/60 font-medium italic">Response within 2 hours</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mt-1">
                <Phone className="text-secondary" size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-charcoal/40 uppercase tracking-widest mb-1">Call Us</p>
                <p className="text-lg font-black text-charcoal font-outfit">+91 1800 555 1234</p>
                <p className="text-charcoal/60 font-medium italic">Mon-Sun: 9AM - 11PM</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mt-1">
                <MapPin className="text-primary" size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-charcoal/40 uppercase tracking-widest mb-1">Headquarters</p>
                <p className="text-lg font-black text-charcoal font-outfit">Vimla Heights, Sector 45</p>
                <p className="text-charcoal/60 font-medium italic">Gurgaon, Haryana, India</p>
              </div>
            </div>
          </div>

          <div className="pt-8 flex items-center gap-4">
             <div className="h-px bg-gray-100 flex-grow"></div>
             <p className="text-charcoal/40 font-bold text-xs uppercase tracking-[0.2em]">Our Socials</p>
             <div className="h-px bg-gray-100 flex-grow"></div>
          </div>
          
          <div className="flex gap-4">
             {['twitter', 'instagram', 'facebook', 'linkedin'].map((social) => (
               <button key={social} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-50 flex-grow text-charcoal/40 hover:text-primary hover:border-primary/20 transition-all font-black font-outfit text-sm uppercase">
                 {social}
               </button>
             ))}
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-7">
          <InquiryForm />
        </div>
      </div>
    </div>
  );
};

export default InquiriesPage;
