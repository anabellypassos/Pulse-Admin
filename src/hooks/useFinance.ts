import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';

export interface Transaction {
  id?: string;
  descricao: string;
  valor: number;
  categoria: string;
  tipo: 'Entrada' | 'Saída';
  data?: string;
}

export function useFinance() {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['finance'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('finance_transactions')
        .select('*')
        .order('data', { ascending: false });
      if (error) throw error;

      const transactions = data as Transaction[];
      
      // Cálculos de Engenharia Financeira
      const entradas = transactions.filter(t => t.tipo === 'Entrada').reduce((acc, t) => acc + Number(t.valor), 0);
      const saidas = transactions.filter(t => t.tipo === 'Saída').reduce((acc, t) => acc + Number(t.valor), 0);
      const saldo = entradas - saidas;

      return { transactions, entradas, saidas, saldo };
    },
  });

  const addTransaction = useMutation({
    mutationFn: async (t: Transaction) => {
      const { error } = await supabase.from('finance_transactions').insert([t]);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['finance'] }),
  });

  const deleteTransaction = useMutation({
    mutationFn: async (id: string) => {
      await supabase.from('finance_transactions').delete().eq('id', id);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['finance'] }),
  });

  return { query, addTransaction, deleteTransaction };
}