import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { useEffect } from 'react';

export function useDashboardData() {
  const queryClient = useQueryClient();

  // Escuta Realtime
  useEffect(() => {
    const channel = supabase.channel('db-changes').on('postgres_changes', { event: '*', schema: 'public' }, () => {
      queryClient.invalidateQueries();
    }).subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [queryClient]);

  return useQuery({
    queryKey: ['dashboard-metrics'],
    queryFn: async () => {
      const [{ data: orders }, { data: users }] = await Promise.all([
        supabase.from('orders').select('*'),
        supabase.from('profiles').select('*')
      ]);

      const revenueByDate = (orders || []).reduce((acc: any, o) => {
        const d = new Date(o.data).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
        acc[d] = (acc[d] || 0) + Number(o.valor);
        return acc;
      }, {});

      return {
        totalRevenue: (orders || []).reduce((sum, o) => sum + Number(o.valor), 0),
        totalOrders: orders?.length || 0,
        totalUsers: users?.length || 0,
        chartData: Object.keys(revenueByDate).map(name => ({ name, total: revenueByDate[name] }))
      };
    }
  });
}