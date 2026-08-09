import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';

export interface Order {
  id?: string;
  cliente: string;
  produto: string;
  valor: number;
  status: 'Pago' | 'Pendente' | 'Cancelado';
  data?: string;
}

export function useOrders() {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['orders'],
    queryFn: async () => {
      const { data, error } = await supabase.from('orders').select('*').order('data', { ascending: false });
      if (error) throw error;
      return data as Order[];
    },
  });

  const addOrder = useMutation({
    mutationFn: async (order: Order) => {
      const { error } = await supabase.from('orders').insert([order]);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['analytics-data'] });
    },
  });

  const deleteOrder = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('orders').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['analytics-data'] });
    },
  });

  return { query, addOrder, deleteOrder };
}