import { createClient } from '@supabase/supabase-js';

// Fallback to dummy values if env vars are missing to allow build to pass
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Helper to check if we are in demo mode
export const isDemoMode = supabaseUrl.includes('placeholder');

// Simple mock user for demo purposes
export const MOCK_USER = {
  id: 'demo-user-123',
  email: 'chef@vimla.com',
  user_metadata: {
    full_name: 'Demo Chef',
  },
};
