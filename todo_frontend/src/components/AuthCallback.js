import { useEffect } from 'react';
import { supabase } from '../utils/supabase';

export default function AuthCallback() {
  useEffect(() => {
    const handle = async () => {
      try {
        const { data, error } = await supabase.auth.getSessionFromUrl();
        if (error) {
          // eslint-disable-next-line no-console
          console.error('Auth callback error:', error);
        }
        if (data?.session) {
          // eslint-disable-next-line no-console
          console.log('Auth session established');
        }
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error('Unexpected auth callback error:', e);
      }
    };
    handle();
  }, []);

  return <div>Processing authentication...</div>;
}
