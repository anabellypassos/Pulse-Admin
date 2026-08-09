import { useState, useMemo } from 'react';
import { Search, Plus, Edit, Trash2, Package, Loader2 } from 'lucide-react';
import { useProducts } from '@/hooks/useProducts';
import { ProductForm } from '@/components/dashboard/ProductForm';
import { type Product } from '@/types/product';
import { toast } from 'sonner';

export default function ProductsPage() {
  const { query, saveMutation, deleteMutation } = useProducts();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = useMemo(() => {
    if (!query.data || !Array.isArray(query.data)) return [];
    return query.data.filter((product: Product) =>
      product.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.categoria.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [query.data, searchTerm]);

  const handleEdit = (p: Product) => {
    setEditingProduct(p);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja remover este produto?")) {
      deleteMutation.mutate(id, {
        onSuccess: () => toast.info("Produto removido."),
        onError: (err: any) => toast.error("Erro ao deletar: " + err.message)
      });
    }
  };

  if (query.isLoading && !query.data) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-primary" size={40} />
        <p className="text-text-secondary animate-pulse">Carregando catálogo...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* HEADER RESPONSIVO */}
      <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-sora text-text-main">Catálogo</h1>
          <p className="text-text-secondary text-xs md:text-sm">Gerencie seus produtos no banco de dados.</p>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={16} />
            <input
              type="text"
              placeholder="Buscar..."
              className="w-full bg-surface border border-border rounded-xl py-2 pl-9 pr-4 text-sm text-text-main outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <button
            onClick={() => { setEditingProduct(null); setIsModalOpen(true); }}
            className="flex items-center gap-2 bg-primary px-4 py-2 rounded-xl font-bold text-white text-sm hover:brightness-110 transition-all active:scale-95 shadow-lg shadow-primary/20"
          >
            <Plus size={16} /> <span className="hidden sm:inline">Novo</span>
          </button>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-border">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead className="bg-background/50 text-text-secondary text-[10px] uppercase font-black tracking-widest">
              <tr>
                <th className="px-4 md:px-6 py-4">Produto</th>
                {/* Ocultamos categoria em telas muito pequenas */}
                <th className="px-4 md:px-6 py-4 hidden sm:table-cell">Categoria</th>
                <th className="px-4 md:px-6 py-4">Preço</th>
                <th className="px-4 md:px-6 py-4 hidden md:table-cell">Estoque</th>
                <th className="px-4 md:px-6 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product: Product) => (
                  <tr key={product.id} className="hover:bg-card/30 transition-colors group">
                    <td className="px-4 md:px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 md:w-9 md:h-9 bg-card border border-border rounded-lg flex items-center justify-center text-primary shrink-0">
                          <Package size={16} />
                        </div>
                        <span className="font-medium text-text-main text-sm truncate max-w-[120px] md:max-w-none">
                          {product.nome}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 md:px-6 py-4 text-sm text-text-secondary hidden sm:table-cell">
                      {product.categoria}
                    </td>
                    <td className="px-4 md:px-6 py-4 font-bold text-secondary text-sm whitespace-nowrap">
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.preco)}
                    </td>
                    <td className="px-4 md:px-6 py-4 text-sm text-text-secondary hidden md:table-cell">
                      {product.estoque} un.
                    </td>
                    <td className="px-4 md:px-6 py-4 text-right">
                      <div className="flex justify-end gap-1">
                        <button 
                          onClick={() => handleEdit(product)} 
                          className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors"
                        >
                          <Edit size={16} />
                        </button>
                        <button 
                          onClick={() => handleDelete(product.id!)} 
                          className="p-2 hover:bg-danger/10 text-danger rounded-lg transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-16 text-center text-text-secondary italic text-sm">
                    Nenhum produto encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <ProductForm
          product={editingProduct}
          onClose={() => setIsModalOpen(false)}
          onSave={(data) => {
            saveMutation.mutate({ ...data, id: editingProduct?.id }, {
              onSuccess: () => {
                toast.success("Operação concluída!");
                setIsModalOpen(false);
              },
              onError: (err: any) => toast.error("Erro: " + err.message)
            });
          }}
        />
      )}
    </div>
  );
}