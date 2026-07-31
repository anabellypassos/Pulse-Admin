import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { productSchema, type Product } from '@/types/product';
import { X } from 'lucide-react';

interface Props {
  product?: Product | null;
  onClose: () => void;
  onSave: (data: Product) => void;
}

export function ProductForm({ product, onClose, onSave }: Props) {
  const { register, handleSubmit, formState: { errors } } = useForm<Product>({
    // Forçamos o cast aqui para alinhar as expectativas do RHF com o Zod
    resolver: zodResolver(productSchema) as any, 
    defaultValues: product || { 
      nome: '', 
      categoria: '', 
      preco: 0, 
      estoque: 0, 
      status: 'Ativo' 
    }
  });

  const onSubmit: SubmitHandler<Product> = (data) => {
    onSave(data);
  };

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-surface border border-border w-full max-w-md rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-6 border-b border-border flex justify-between items-center">
          <h2 className="text-xl font-bold font-sora">
            {product ? 'Editar Produto' : 'Novo Produto'}
          </h2>
          <button type="button" onClick={onClose} className="text-text-secondary hover:text-white transition-colors">
            <X size={20}/>
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          <div>
            <label className="text-sm text-text-secondary block mb-1">Nome do Produto</label>
            <input 
              {...register('nome')} 
              className="w-full bg-card border border-border rounded-lg px-4 py-2 text-text-main outline-none focus:ring-2 focus:ring-primary/50" 
            />
            {errors.nome && <p className="text-xs text-danger mt-1">{errors.nome.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-text-secondary block mb-1">Preço (R$)</label>
              <input 
                type="number" 
                step="0.01" 
                // AQUI ESTÁ O SEGREDO: valueAsNumber: true
                {...register('preco', { valueAsNumber: true })} 
                className="w-full bg-card border border-border rounded-lg px-4 py-2 text-text-main" 
              />
              {errors.preco && <p className="text-xs text-danger mt-1">{errors.preco.message}</p>}
            </div>
            <div>
              <label className="text-sm text-text-secondary block mb-1">Estoque</label>
              <input 
                type="number" 
                // AQUI TAMBÉM: valueAsNumber: true
                {...register('estoque', { valueAsNumber: true })} 
                className="w-full bg-card border border-border rounded-lg px-4 py-2 text-text-main" 
              />
              {errors.estoque && <p className="text-xs text-danger mt-1">{errors.estoque.message}</p>}
            </div>
          </div>

          <div>
            <label className="text-sm text-text-secondary block mb-1">Categoria</label>
            <select 
              {...register('categoria')} 
              className="w-full bg-card border border-border rounded-lg px-4 py-2 text-text-main outline-none"
            >
              <option value="">Selecione...</option>
              <option value="Eletrônicos">Eletrônicos</option>
              <option value="Software">Software</option>
              <option value="Serviços">Serviços</option>
            </select>
            {errors.categoria && <p className="text-xs text-danger mt-1">{errors.categoria.message}</p>}
          </div>

          <div className="flex gap-3 pt-4">
            <button 
              type="button" 
              onClick={onClose} 
              className="flex-1 px-4 py-2 border border-border rounded-lg text-text-main hover:bg-card transition-colors"
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 font-bold transition-all active:scale-95"
            >
              Salvar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}