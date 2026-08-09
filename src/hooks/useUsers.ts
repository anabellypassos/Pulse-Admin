import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';

export interface UserProfile {
  id: string;
  full_name: string;
  role: 'admin' | 'editor' | 'user';
  avatar_url?: string;
  updated_at: string;
}

export function useUsers() {
  return useQuery({
    queryKey: ['users-list'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('full_name', { ascending: true });

      if (error) throw error;
      return data as UserProfile[];
    },
  });
}