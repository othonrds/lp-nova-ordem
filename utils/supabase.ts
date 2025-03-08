import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
let supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
let supabaseServiceRoleKey = process.env.NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY || '';

// Clean up keys (remove any extra quotes)
supabaseAnonKey = supabaseAnonKey.replace(/^["']|["']$/g, '');
supabaseServiceRoleKey = supabaseServiceRoleKey.replace(/^["']|["']$/g, '');

console.log('Supabase URL:', supabaseUrl);
console.log('Supabase Service Role Key available:', !!supabaseServiceRoleKey);
console.log('Supabase Service Role Key length:', supabaseServiceRoleKey.length);

// Regular client with anon key
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Admin client with service role key and explicit headers
export const supabaseAdmin = createClient(
  supabaseUrl,
  supabaseServiceRoleKey,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    },
    global: {
      headers: {
        'apikey': supabaseServiceRoleKey,
        'Authorization': `Bearer ${supabaseServiceRoleKey}`
      }
    }
  }
);

// For debugging
console.log('Admin client created successfully'); 