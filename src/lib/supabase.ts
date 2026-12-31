import { createClient } from '@supabase/supabase-js';

export const ADMIN_EMAIL = 'sdbkhanavali@gmail.com';

const rawSupabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

let supabaseUrl: string | undefined;
try {
  if (rawSupabaseUrl) {
    supabaseUrl = new URL(rawSupabaseUrl.trim()).origin;
  }
} catch {
  supabaseUrl = rawSupabaseUrl;
}

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('your-project-id') &&
    !supabaseAnonKey.includes('your-supabase-anon-key')
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;
