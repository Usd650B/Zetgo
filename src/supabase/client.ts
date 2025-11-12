'use client';

import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let cachedClient: SupabaseClient | null = null;

function ensureEnv(value: string | undefined, key: string): string {
  if (!value) {
    throw new Error(
      `Missing Supabase environment variable: ${key}. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.`,
    );
  }
  return value;
}

export function getSupabaseClient(): SupabaseClient {
  if (!cachedClient) {
    const supabaseUrl = ensureEnv(process.env.NEXT_PUBLIC_SUPABASE_URL, 'NEXT_PUBLIC_SUPABASE_URL');
    const supabaseAnonKey = ensureEnv(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, 'NEXT_PUBLIC_SUPABASE_ANON_KEY');

    cachedClient = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        detectSessionInUrl: true,
        storageKey: 'zetgo.supabase.auth',
      },
    });
  }

  return cachedClient;
}
