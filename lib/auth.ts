import { supabase } from './supabase';

export interface AdminUser {
  id: string;
  email: string;
  role: 'super_admin' | 'admin' | 'editor';
  permissions: string[];
  created_at: string;
  last_login: string;
}

export const checkAdminAccess = async (email: string): Promise<boolean> => {
  try {
    const response = await fetch('/api/admin/check-access', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const { isAdmin } = await response.json();
    return isAdmin;
  } catch (error) {
    console.error('Error checking admin access:', error);
    return false;
  }
};

export const signInWithMagicLink = async (email: string) => {
  if (!supabase) {
    throw new Error('Supabase is not configured');
  }
  
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${window.location.origin}/admin`
    }
  });

  if (error) throw error;
};

export const signOut = async () => {
  if (!supabase) return;
  await supabase.auth.signOut();
};

export const getCurrentUser = async () => {
  if (!supabase) return null;
  
  const { data: { session } } = await supabase.auth.getSession();
  return session?.user || null;
};