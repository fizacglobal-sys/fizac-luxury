import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let cachedSupabase: SupabaseClient | null = null;

function initSupabase(): SupabaseClient {
  if (cachedSupabase) return cachedSupabase;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Fizac Engine Error: Missing Supabase Environment Variables inside your root .env file.'
    );
  }

  cachedSupabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false,
    },
  });

  return cachedSupabase;
}

// Keeps existing `import { supabase } from '@/lib/supabase'` working without
// throwing during static build-time module evaluation.
export const supabase = new Proxy({} as SupabaseClient, {
  get(_target, prop, receiver) {
    const client = initSupabase();
    const value = Reflect.get(client, prop, receiver);
    return typeof value === 'function' ? value.bind(client) : value;
  },
});

export function getSupabase(): SupabaseClient {
  return initSupabase();
}