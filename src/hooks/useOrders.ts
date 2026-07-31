import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';

// Definindo a interface para o TypeScript (Nível Engenheiro)
export interface Order {
  id: string;
  cliente: string;
  produto: string;
  valor: number;
  status: 'Pago' | 'Pendente' | 'Cancelado';
  data: string;
}

export function useOrders() {
  return useQuery<Order[]>({
    queryKey: ['orders'],
    queryFn: async () => {
      // Simulação de chamada de API (Mock)
      // Em produção, seria: const { data } = await api.get('/orders');
      return [
        { id: "#12458", cliente: "João Silva", produto: "Plano Pro", valor: 299, status: "Pago", data: "18/05/2024" },
        { id: "#12457", cliente: "Maria Oliveira", produto: "Consultoria", valor: 599, status: "Pendente", data: "18/05/2024" },
        { id: "#12456", cliente: "Carlos Santos", produto: "E-book UI/UX", valor: 49, status: "Pago", data: "17/05/2024" },
      ] as Order[];
    },
  });
}