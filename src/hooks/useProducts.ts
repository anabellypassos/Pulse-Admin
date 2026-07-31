import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { type Product } from '@/types/product'; 
let mockProducts: Product[] = [
  { id: '1', nome: 'Macbook Pro M3', categoria: 'Eletrônicos', preco: 15900, estoque: 10, status: 'Ativo' },
  { id: '2', nome: 'iPhone 15 Pro', categoria: 'Eletrônicos', preco: 8900, estoque: 25, status: 'Ativo' },
];

export function useProducts() {
  const queryClient = useQueryClient();

  // READ
  const query = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      // Dica de Engenheiro: Em um projeto real com backend, você usaria o import 'api' aqui:
      // const response = await api.get('/products');
      // return response.data;
      return [...mockProducts];
    },
  });

  // CREATE/UPDATE
  const saveMutation = useMutation({
    mutationFn: async (data: Product) => {
      if (data.id) {
        mockProducts = mockProducts.map(p => p.id === data.id ? data : p);
      } else {
        const newProduct = { 
          ...data, 
          id: Math.random().toString(36).substring(2, 9) 
        };
        mockProducts.push(newProduct);
      }
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['products'] }),
  });

  // DELETE
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      mockProducts = mockProducts.filter(p => p.id !== id);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['products'] }),
  });

  return { query, saveMutation, deleteMutation };
}