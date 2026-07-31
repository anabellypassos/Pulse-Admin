import { z } from 'zod';

export const productSchema = z.object({
  id: z.string().optional(),
  nome: z.string().min(3, "O nome deve ter pelo menos 3 caracteres"),
  categoria: z.string().min(1, "Selecione uma categoria"),
  // Mudamos para number() puro para maior rigor tipado
  preco: z.number().min(0.01, "O preço deve ser maior que zero"),
  estoque: z.number().int().min(0, "Estoque não pode ser negativo"),
  status: z.enum(['Ativo', 'Inativo']).default('Ativo'),
});

export type Product = z.infer<typeof productSchema>;