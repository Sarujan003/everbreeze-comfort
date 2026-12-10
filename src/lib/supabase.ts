import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export interface QuoteRequest {
  id: string;
  reference: string;
  name: string;
  organization: string | null;
  email: string;
  phone: string;
  service: string;
  urgency: 'standard' | 'emergency';
  details: string | null;
  status: 'new' | 'in_progress' | 'completed' | 'archived';
  created_at: string;
}
