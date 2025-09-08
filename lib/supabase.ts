import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Check if URLs are valid and not placeholders
const isValidUrl = (url: string) => {
  try {
    new URL(url);
    return !url.includes('your_supabase_project_url');
  } catch {
    return false;
  }
};

if (!supabaseUrl || !supabaseAnonKey || !isValidUrl(supabaseUrl)) {
  console.warn('Supabase environment variables are not set. Please configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your .env.local file.');
}

export const supabase = supabaseUrl && supabaseAnonKey && isValidUrl(supabaseUrl)
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Server-side client with service role key (for admin operations)
// export const supabaseAdmin = process.env.SUPABASE_SERVICE_ROLE_KEY
//   ? createClient(supabaseUrl, process.env.SUPABASE_SERVICE_ROLE_KEY!)
//   : null;