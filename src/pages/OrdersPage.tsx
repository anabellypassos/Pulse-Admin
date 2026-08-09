import { useState, type FormEvent } from 'react';
import { useOrders } from '@/hooks/useOrders';
import { Plus, Trash2, Loader2, ShoppingCart, DollarSign } from 'lucide-react';
import { toast } from 'sonner';

export function OrdersPage() {
  const { query, addOrder, deleteOrder } = useOrders();
  const [isAdding, setIsAdding] = useState(false);
  const [form, setForm] = useState({ cliente: '', produto: '', valor: 0, status: 'Pago' as const });

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (form.valor <= 0) return toast.error("O valor deve ser maior que zero");

    addOrder.mutate(form, {
      onSuccess: () => {
        toast.success("Venda registrada!");
        setIsAdding(false);
        setForm({ cliente: '', produto: '', valor: 0, status: 'Pago' });
      }
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* HEADER RESPONSIVO */}
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-sora text-text-main flex items-center gap-2">
            <ShoppingCart className="text-primary" size={28} />
            Vendas & Pedidos
          </h1>
          <p className="text-text-secondary text-xs md:text-sm">Controle de faturamento em tempo real.</p>
        </div>
        
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-primary text-white px-5 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:brightness-110 transition-all active:scale-95 shadow-lg shadow-primary/20 w-full sm:w-auto"
        >
          {isAdding ? <Plus className="rotate-45 transition-transform" size={18} /> : <Plus size={18} />}
          {isAdding ? 'Cancelar' : 'Novo Pedido'}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSave} className="bg-surface p-4 md:p-6 rounded-3xl border border-border grid grid-cols-1 md:grid-cols-4 gap-4 animate-in slide-in-from-top-4 duration-300">
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-text-secondary ml-1">Cliente</label>
            <input placeholder="Nome" className="w-full bg-card border border-border p-3 rounded-xl text-white outline-none focus:ring-2 focus:ring-primary/50" value={form.cliente} onChange={e => setForm({...form, cliente: e.target.value})} required />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-text-secondary ml-1">Produto</label>
            <input placeholder="Ex: Mouse Gamer" className="w-full bg-card border border-border p-3 rounded-xl text-white outline-none focus:ring-2 focus:ring-primary/50" value={form.produto} onChange={e => setForm({...form, produto: e.target.value})} required />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-text-secondary ml-1">Valor</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary text-sm">R$</span>
              <input type="number" step="0.01" className="w-full bg-card border border-border p-3 pl-10 rounded-xl text-white outline-none focus:ring-2 focus:ring-primary/50" value={form.valor || ''} onChange={e => setForm({...form, valor: Number(e.target.value)})} required />
            </div>
          </div>
          <div className="flex items-end">
            <button className="w-full bg-success text-white font-bold rounded-xl py-3 shadow-lg shadow-success/20 hover:brightness-110 transition-all">
              Confirmar Venda
            </button>
          </div>
        </form>
      )}

      <div className="bg-surface border border-border rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-border">
          <table className="w-full text-left border-collapse min-w-[500px]">
            <thead className="bg-background/50 text-text-secondary text-[10px] uppercase font-black tracking-widest border-b border-border">
              <tr>
                <th className="px-6 py-5">Cliente</th>
                <th className="px-6 py-5">Produto</th>
                <th className="px-6 py-5">Valor</th>
                <th className="px-6 py-5 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {query.isLoading ? (
                <tr><td colSpan={4} className="py-20"><Loader2 className="animate-spin text-primary mx-auto" size={32}/></td></tr>
              ) : query.data?.length === 0 ? (
                <tr><td colSpan={4} className="py-20 text-center text-text-secondary italic">Nenhuma venda encontrada.</td></tr>
              ) : query.data?.map(order => (
                <tr key={order.id} className="hover:bg-card/30 transition-colors group">
                  <td className="px-6 py-5">
                    <p className="font-semibold text-text-main text-sm">{order.cliente}</p>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-text-secondary text-sm">{order.produto}</p>
                  </td>
                  <td className="px-6 py-5">
                    <span className="font-bold text-success text-sm whitespace-nowrap">
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(order.valor)}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button 
                      onClick={() => { if(confirm("Remover registro de venda?")) deleteOrder.mutate(order.id!) }} 
                      className="text-text-secondary hover:text-danger p-2 hover:bg-danger/10 rounded-xl transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}