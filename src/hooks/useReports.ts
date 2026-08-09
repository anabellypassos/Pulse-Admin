import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';

export interface ReportData {
  totalRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  bestSeller: string;
  recentActivity: any[];
}

export function useReports() {
  return useQuery({
    queryKey: ['reports-summary'],
    queryFn: async () => {
      const { data: orders, error: ordersError } = await supabase
        .from('orders')
        .select('*');

      if (ordersError) throw ordersError;

      const totalRevenue = orders.reduce((acc, curr) => acc + Number(val(curr.valor)), 0);
      const totalOrders = orders.length;
      const avg = totalOrders > 0 ? totalRevenue / totalOrders : 0;

      const counts = orders.reduce((acc: any, curr) => {
        acc[curr.produto] = (acc[curr.produto] || 0) + 1;
        return acc;
      }, {});
      
      const bestSeller = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b, "Nenhum");

      return {
        totalRevenue,
        totalOrders,
        averageOrderValue: avg,
        bestSeller,
        recentActivity: orders.slice(0, 10) 
      };
    }
  });
}

const val = (v: any) => isNaN(Number(v)) ? 0 : Number(v);