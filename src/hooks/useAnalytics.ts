import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { useEffect } from 'react';

export function useAnalytics() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const channel = supabase
      .channel('analytics-realtime')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => {
        queryClient.invalidateQueries({ queryKey: ['analytics-data'] });
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [queryClient]);

  // 2. Busca e Processa os dados
  return useQuery({
    queryKey: ['analytics-data'],
    queryFn: async () => {
      const { data: orders } = await supabase.from('orders').select('*');
      if (!orders) return { chartData: [], totalRevenue: 0 };

      // Agrupa receita por data
      const revenueByDate = orders.reduce((acc: any, order) => {
        const date = new Date(order.data).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
        acc[date] = (acc[date] || 0) + Number(order.valor);
        return acc;
      }, {});

      const chartData = Object.keys(revenueByDate).map(date => ({
        name: date,
        total: revenueByDate[date]
      }));

      const totalRevenue = orders.reduce((sum, order) => sum + Number(order.valor), 0);

      return { chartData, totalRevenue, totalOrders: orders.length };
    }
  });
}