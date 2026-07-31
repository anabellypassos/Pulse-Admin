import { useState } from 'react';
import { Plus, Edit, Trash2, Package } from 'lucide-react';
import { useProducts } from '@/hooks/useProducts';
import { ProductForm } from '@/components/dashboard/ProductForm';
import { type Product } from '@/types/product';

export function ProductsPage() {
  const { query, saveMutation, deleteMutation } = useProducts();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const handleEdit = (p: Product) => {
    setEditingProduct(p);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-sora">Produtos</h1>
          <p className="text-text-secondary">Gerencie seu catálogo de produtos</p>
        </div>
        <button 
          onClick={() => { setEditingProduct(null); setIsModalOpen(true); }}
          className="flex items-center gap-2 bg-primary px-4 py-2 rounded-xl font-bold hover:bg-primary/90 transition-all"
        >
          <Plus size={18} /> Novo Produto
        </button>
      </div>

      <div className="bg-surface border border-border rounded-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-background/50 text-text-secondary text-xs uppercase font-bold">
            <tr>
              <th className="px-6 py-4">Produto</th>
              <th className="px-6 py-4">Categoria</th>
              <th className="px-6 py-4">Preço</th>
              <th className="px-6 py-4">Estoque</th>
              <th className="px-6 py-4 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {query.data?.map(product => (
              <tr key={product.id} className="hover:bg-card/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-card rounded flex items-center justify-center text-primary"><Package size={16}/></div>
                    <span className="font-medium">{product.nome}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-text-secondary">{product.categoria}</td>
                <td className="px-6 py-4 font-semibold text-secondary">R$ {product.preco.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm">{product.estoque} un.</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => handleEdit(product)} className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors"><Edit size={18}/></button>
                    <button onClick={() => deleteMutation.mutate(product.id!)} className="p-2 hover:bg-danger/10 text-danger rounded-lg transition-colors"><Trash2 size={18}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <ProductForm 
          product={editingProduct} 
          onClose={() => setIsModalOpen(false)} 
          onSave={(data) => {
            saveMutation.mutate({ ...data, id: editingProduct?.id });
            setIsModalOpen(false);
          }}
        />
      )}
    </div>
  );
}