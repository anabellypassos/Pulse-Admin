import { type FC } from "react";
import { cn } from "@/lib/utils";
import { useOrders } from "@/hooks/useOrders"; // Importamos o hook real
import { Loader2, PackageX } from "lucide-react"; // Ícones para feedback

const statusStyles: Record<string, string> = {
  Pago: "bg-success/10 text-success",
  Pendente: "bg-warning/10 text-warning",
  Cancelado: "bg-danger/10 text-danger",
};

export const OrdersTable: FC = () => {
  const { query } = useOrders();
  const { data: orders, isLoading } = query;

  return (
    <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-sm">
      <div className="p-6 border-b border-border flex justify-between items-center">
        <h3 className="text-lg font-bold font-sora text-text-main">Pedidos recentes</h3>
        <span className="text-xs text-text-secondary px-2 py-1 bg-card rounded-md">Real-time</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-background/50 text-text-secondary text-[10px] uppercase tracking-wider font-bold">
            <tr>
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4">Cliente</th>
              <th className="px-6 py-4">Produto</th>
              <th className="px-6 py-4">Valor</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Data</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border">
            {/* 2. Estado de Carregamento */}
            {isLoading ? (
              <tr>
                <td colSpan={6} className="py-20 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <Loader2 className="animate-spin text-primary" size={32} />
                    <p className="text-sm text-text-secondary">Sincronizando com o banco...</p>
                  </div>
                </td>
              </tr>
            ) : orders && orders.length > 0 ? (
              // 3. Renderização dos dados reais
              orders.slice(0, 5).map((order) => ( 
                <tr key={order.id} className="hover:bg-card/30 transition-colors group">
                  <td className="px-6 py-4 text-xs font-mono text-primary truncate max-w-[80px]">
                    #{order.id?.substring(0, 5)}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-text-main">{order.cliente}</td>
                  <td className="px-6 py-4 text-sm text-text-secondary">{order.produto}</td>
                  <td className="px-6 py-4 text-sm font-bold text-text-main">
                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(order.valor)}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span className={cn("px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter", statusStyles[order.status])}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-text-secondary text-right">
                    {new Date(order.data!).toLocaleDateString('pt-BR')}
                  </td>
                </tr>
              ))
            ) : (
              // 4. Estado Vazio
              <tr>
                <td colSpan={6} className="py-20 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <PackageX className="text-text-secondary/20" size={48} />
                    <p className="text-sm text-text-secondary">Nenhum pedido encontrado no sistema.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};