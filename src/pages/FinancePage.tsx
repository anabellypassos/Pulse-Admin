import { useState, type FormEvent } from 'react'; // Adicionado FormEvent
import { useFinance, type Transaction } from '@/hooks/useFinance';
import { ArrowUpCircle, ArrowDownCircle, Plus, Trash2, Wallet, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export function FinancePage() {
  const { query, addTransaction, deleteTransaction } = useFinance();
  const [isAdding, setIsAdding] = useState(false);
  const [form, setForm] = useState<Transaction>({ 
    descricao: '', valor: 0, categoria: 'Geral', tipo: 'Entrada' 
  });

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (form.valor <= 0) return toast.error("Insira um valor maior que zero");
    
    addTransaction.mutate(form, {
      onSuccess: () => {
        toast.success("Lançamento realizado!");
        setIsAdding(false);
        setForm({ descricao: '', valor: 0, categoria: 'Geral', tipo: 'Entrada' });
      }
    });
  };

  const formatBRL = (val: number) => 
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500">
      
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-sora text-text-main">Financeiro</h1>
          <p className="text-text-secondary text-sm">Controle seu fluxo de caixa real.</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-primary text-white px-5 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-primary/20 w-full sm:w-auto"
        >
          {isAdding ? <Plus className="rotate-45 transition-transform" size={18} /> : <Plus size={18} />}
          {isAdding ? 'Cancelar' : 'Nova Transação'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-surface border border-border p-5 md:p-6 rounded-2xl shadow-sm group">
          <div className="flex justify-between items-start mb-2">
            <p className="text-xs font-bold uppercase tracking-wider text-text-secondary">Saldo Atual</p>
            <Wallet className="text-primary group-hover:scale-110 transition-transform" size={20} />
          </div>
          <h3 className={cn("text-2xl font-bold font-sora", (query.data?.saldo || 0) >= 0 ? "text-text-main" : "text-danger")}>
            {formatBRL(query.data?.saldo || 0)}
          </h3>
        </div>

        <div className="bg-surface border border-border p-5 md:p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <p className="text-xs font-bold uppercase tracking-wider text-text-secondary">Entradas</p>
            <ArrowUpCircle className="text-success" size={20} />
          </div>
          <h3 className="text-2xl font-bold font-sora text-success">
            {formatBRL(query.data?.entradas || 0)}
          </h3>
        </div>

        <div className="bg-surface border border-border p-5 md:p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <p className="text-xs font-bold uppercase tracking-wider text-text-secondary">Saídas</p>
            <ArrowDownCircle className="text-danger" size={20} />
          </div>
          <h3 className="text-2xl font-bold font-sora text-danger">
            {formatBRL(query.data?.saidas || 0)}
          </h3>
        </div>
      </div>

      {isAdding && (
        <form onSubmit={handleSave} className="bg-surface p-4 md:p-6 rounded-3xl border border-border grid grid-cols-1 md:grid-cols-5 gap-4 animate-in slide-in-from-top-4 duration-300 shadow-xl">
          <div className="md:col-span-2 space-y-1">
            <label className="text-[10px] uppercase font-bold text-text-secondary ml-1">Descrição</label>
            <input placeholder="Ex: Venda de Headset" className="w-full bg-card border border-border p-3 rounded-xl text-white outline-none focus:ring-2 focus:ring-primary/50" value={form.descricao} onChange={e => setForm({...form, descricao: e.target.value})} required />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-text-secondary ml-1">Valor</label>
            <input type="number" step="0.01" placeholder="R$ 0,00" className="w-full bg-card border border-border p-3 rounded-xl text-white outline-none focus:ring-2 focus:ring-primary/50" value={form.valor || ''} onChange={e => setForm({...form, valor: Number(e.target.value)})} required />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-text-secondary ml-1">Tipo</label>
            <select className="w-full bg-card border border-border p-3 rounded-xl text-white outline-none" value={form.tipo} onChange={e => setForm({...form, tipo: e.target.value as any})}>
              <option value="Entrada">Entrada</option>
              <option value="Saída">Saída</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="w-full bg-primary text-white font-bold rounded-xl py-3 shadow-lg shadow-primary/20 hover:brightness-110 transition-all">
              Lançar
            </button>
          </div>
        </form>
      )}

      <div className="bg-surface border border-border rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-border">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead className="bg-background/50 text-text-secondary text-[10px] uppercase font-black tracking-widest border-b border-border">
              <tr>
                <th className="px-6 py-5">Data</th>
                <th className="px-6 py-5">Descrição</th>
                <th className="px-6 py-5">Categoria</th>
                <th className="px-6 py-5">Valor</th>
                <th className="px-6 py-5 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {query.isLoading ? (
                <tr><td colSpan={5} className="py-20 text-center"><Loader2 className="animate-spin text-primary mx-auto" size={32}/></td></tr>
              ) : query.data?.transactions.length === 0 ? (
                <tr><td colSpan={5} className="py-20 text-center text-text-secondary italic">Nenhuma movimentação registrada.</td></tr>
              ) : query.data?.transactions.map(t => (
                <tr key={t.id} className="hover:bg-card/30 transition-colors group">
                  <td className="px-6 py-5 text-text-secondary text-sm">
                    {new Date(t.data!).toLocaleDateString('pt-BR')}
                  </td>
                  <td className="px-6 py-5">
                    <p className="font-semibold text-text-main text-sm">{t.descricao}</p>
                  </td>
                  <td className="px-6 py-5 text-text-secondary text-sm">{t.categoria}</td>
                  <td className={cn("px-6 py-5 font-bold text-sm whitespace-nowrap", t.tipo === 'Entrada' ? "text-success" : "text-danger")}>
                    {t.tipo === 'Entrada' ? '+ ' : '- '} {formatBRL(Number(t.valor))}
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button 
                      onClick={() => { if(confirm("Excluir lançamento?")) deleteTransaction.mutate(t.id!) }} 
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