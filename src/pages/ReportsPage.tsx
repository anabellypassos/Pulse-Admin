import { useReports } from '@/hooks/useReports';
import { FileText, Download, Printer, TrendingUp, Package, DollarSign, Loader2, BarChart3 } from 'lucide-react';
import { toast } from 'sonner';

export function ReportsPage() {
  const { data, isLoading } = useReports();

  const handleExportCSV = () => {
    if (!data?.recentActivity) return;
    
    const headers = "ID,Cliente,Produto,Valor,Data\n";
    const rows = data.recentActivity.map(o => `${o.id},${o.cliente},${o.produto},${o.valor},${o.data}`).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `relatorio-vendas-${new Date().toLocaleDateString()}.csv`;
    a.click();
    toast.success("CSV exportado com sucesso!");
  };

  if (isLoading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-4 text-text-secondary">
        <Loader2 className="animate-spin text-primary" size={40} />
        <p className="font-medium animate-pulse">Gerando relatórios...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500">
      
      {/* CABEÇALHO DE AÇÕES RESPONSIVO */}
      <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center no-print">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-sora text-text-main flex items-center gap-2">
            <BarChart3 className="text-primary" size={28} />
            Relatórios
          </h1>
          <p className="text-text-secondary text-xs md:text-sm">Consolidado de performance do sistema.</p>
        </div>
        
        <div className="grid grid-cols-2 gap-3 w-full md:w-auto">
          <button 
            onClick={() => window.print()}
            className="flex items-center justify-center gap-2 bg-surface border border-border px-4 py-2.5 rounded-xl text-text-main text-sm font-semibold hover:bg-card transition-all active:scale-95"
          >
            <Printer size={16} /> <span className="hidden xs:inline">PDF</span>
          </button>
          <button 
            onClick={handleExportCSV}
            className="flex items-center justify-center gap-2 bg-primary text-white px-4 py-2.5 rounded-xl font-bold text-sm hover:brightness-110 transition-all active:scale-95 shadow-lg shadow-primary/20"
          >
            <Download size={16} /> <span className="hidden xs:inline">Exportar</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <ReportCard title="Faturamento" value={formatBRL(data?.totalRevenue || 0)} icon={DollarSign} color="text-success" />
        <ReportCard title="Pedidos" value={data?.totalOrders.toString() || "0"} icon={Package} color="text-primary" />
        <ReportCard title="Ticket Médio" value={formatBRL(data?.averageOrderValue || 0)} icon={TrendingUp} color="text-secondary" />
        <ReportCard title="Top Venda" value={data?.bestSeller || "---"} icon={FileText} color="text-warning" />
      </div>

      <div className="bg-surface border border-border rounded-3xl overflow-hidden shadow-sm print:border-none print:shadow-none">
        <div className="p-5 md:p-6 border-b border-border bg-background/30 flex justify-between items-center">
          <h3 className="text-base md:text-lg font-bold font-sora">Vendas Recentes</h3>
          <span className="text-[10px] text-text-secondary uppercase tracking-widest font-bold">Auditoria</span>
        </div>
        
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-border">
          <table className="w-full text-left border-collapse min-w-[550px]">
            <thead className="bg-background/50 text-text-secondary text-[10px] uppercase font-black tracking-widest border-b border-border">
              <tr>
                <th className="px-6 py-4">ID Pedido</th>
                <th className="px-6 py-4">Cliente</th>
                <th className="px-6 py-4">Produto</th>
                <th className="px-6 py-4 text-right">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {data?.recentActivity.map((order) => (
                <tr key={order.id} className="hover:bg-card/20 transition-colors">
                  <td className="px-6 py-4 text-[10px] font-mono text-text-secondary">#{order.id.slice(0, 8)}</td>
                  <td className="px-6 py-4 text-sm font-medium text-text-main">{order.cliente}</td>
                  <td className="px-6 py-4 text-sm text-text-secondary">{order.produto}</td>
                  <td className="px-6 py-4 text-right font-bold text-text-main text-sm">{formatBRL(order.valor)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="hidden print:block text-center pt-10 border-t border-border mt-10">
        <p className="text-xs text-gray-500">Documento gerado automaticamente pelo Pulse Admin</p>
        <p className="text-[10px] text-gray-400 mt-1">{new Date().toLocaleString('pt-BR')}</p>
      </div>
    </div>
  );
}

function ReportCard({ title, value, icon: Icon, color }: any) {
  return (
    <div className="bg-surface border border-border p-5 md:p-6 rounded-2xl flex flex-col gap-3 group hover:border-primary/30 transition-all cursor-default">
      <div className="flex justify-between items-center text-text-secondary">
        <span className="text-[10px] font-black uppercase tracking-widest">{title}</span>
        <div className={`p-2 rounded-lg bg-card border border-border ${color}`}>
          <Icon size={16} />
        </div>
      </div>
      <span className="text-xl md:text-2xl font-bold text-text-main font-sora truncate" title={value}>
        {value}
      </span>
    </div>
  );
}

function formatBRL(val: number) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
}