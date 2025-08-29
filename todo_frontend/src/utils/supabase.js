import { createClient } from '@supabase/supabase-js';
import { getURL } from './getURL';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseKey = process.env.REACT_APP_SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  // eslint-disable-next-line no-console
  console.warn(
    'Supabase not configured: missing REACT_APP_SUPABASE_URL or REACT_APP_SUPABASE_KEY'
  );
}

export const supabase = createClient(supabaseUrl || '', supabaseKey || '', {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
});

export const signUp = async (email, password) => {
  return supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${getURL()}auth/callback`,
    },
  });
};

export const signInWithPassword = async (email, password) => {
  return supabase.auth.signInWithPassword({ email, password });
};

export const signInWithMagicLink = async (email) => {
  return supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${getURL()}auth/callback`,
    },
  });
};

export const resetPassword = async (email) => {
  return supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${getURL()}auth/reset-password`,
  });
};

export const signInWithOAuth = async (provider) => {
  return supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: `${getURL()}auth/callback`,
    },
  });
};

export const signOut = async () => {
  return supabase.auth.signOut();
};
