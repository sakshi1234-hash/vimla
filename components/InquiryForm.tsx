'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { LucideIcon, Send as SendIcon, User as UserIcon, Mail as MailIcon, MessageCircle as MsgIcon, BookOpen as BookIcon } from 'lucide-react';

const inquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type InquiryFormData = z.infer<typeof inquirySchema>;

const InquiryForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
  });

  const onSubmit = async (data: InquiryFormData) => {
    try {
      const { error } = await supabase
        .from('inquiries')
        .insert([data]);

      if (error) throw error;

      alert('Thank you! Your inquiry has been submitted successfully.');
      reset();
    } catch (error: any) {
      console.error('Inquiry submission failed:', error.message);
      alert('Failed to submit inquiry. Please try again.');
    }
  };

  const InputField = ({ label, name, icon: Icon, type = 'text', placeholder, errors }: any) => (
    <div className="space-y-2">
      <label className="text-sm font-bold text-charcoal/70 flex items-center gap-2">
        <Icon size={16} className="text-primary" />
        {label}
      </label>
      <input
        type={type}
        {...register(name)}
        className={`w-full px-4 py-3 rounded-xl border border-gray-100 focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all outline-none ${
          errors[name] ? 'border-primary ring-2 ring-primary/10' : ''
        }`}
        placeholder={placeholder}
      />
      {errors[name] && (
        <p className="text-primary text-xs font-bold">{errors[name].message}</p>
      )}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-8 md:p-12 shadow-2xl shadow-charcoal/5"
    >
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-black font-outfit text-charcoal mb-3">Partner With Us</h2>
        <p className="text-charcoal/60 font-medium">Franchise inquiries, feedback, or just a hello!</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField
            label="Full Name"
            name="name"
            icon={UserIcon}
            placeholder="Jane Smith"
            errors={errors}
          />
          <InputField
            label="Email Address"
            name="email"
            icon={MailIcon}
            type="email"
            placeholder="jane@example.com"
            errors={errors}
          />
        </div>

        <InputField
          label="Subject"
          name="subject"
          icon={BookIcon}
          placeholder="I'm interested in a franchise"
          errors={errors}
        />

        <div className="space-y-2">
          <label className="text-sm font-bold text-charcoal/70 flex items-center gap-2">
            <MsgIcon size={16} className="text-primary" />
            Your Message
          </label>
          <textarea
            {...register('message')}
            rows={5}
            className={`w-full px-4 py-3 rounded-xl border border-gray-100 focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all outline-none resize-none ${
              errors.message ? 'border-primary ring-2 ring-primary/10' : ''
            }`}
            placeholder="Tell us more..."
          />
          {errors.message && (
            <p className="text-primary text-xs font-bold">{errors.message.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full btn-primary py-4 mt-4 flex items-center justify-center space-x-2"
        >
          {isSubmitting ? (
            'Sending...'
          ) : (
            <>
              <SendIcon size={20} />
              <span>Send Message</span>
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
};

export default InquiryForm;
