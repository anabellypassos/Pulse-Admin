import { type FC } from "react";
import { cn } from "@/lib/utils";

const orders = [
  { id: "#12458", cliente: "João Silva", produto: "Plano Pro", valor: "R$ 299,00", status: "Pago", data: "18/05/2024" },
  { id: "#12457", cliente: "Maria Oliveira", produto: "Consultoria", valor: "R$ 599,00", status: "Pendente", data: "18/05/2024" },
  { id: "#12456", cliente: "Carlos Santos", produto: "E-book UI/UX", valor: "R$ 49,00", status: "Pago", data: "17/05/2024" },
  { id: "#12455", cliente: "Juliana Costa", produto: "Plano Basic", valor: "R$ 99,00", status: "Cancelado", data: "17/05/2024" },
  { id: "#12454", cliente: "Pedro Almeida", produto: "Mentoria", valor: "R$ 399,00", status: "Pago", data: "16/05/2024" },
];

const statusStyles: Record<string, string> = {
  Pago: "bg-success/10 text-success",
  Pendente: "bg-warning/10 text-warning",
  Cancelado: "bg-danger/10 text-danger",
};

export const OrdersTable: FC = () => {
  return (
    <div className="bg-surface border border-border rounded-2xl overflow-hidden">
      <div className="p-6 border-b border-border">
        <h3 className="text-lg font-bold font-sora">Pedidos recentes</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-background/50 text-text-secondary text-xs uppercase">
            <tr>
              <th className="px-6 py-4 font-medium">Pedido</th>
              <th className="px-6 py-4 font-medium">Cliente</th>
              <th className="px-6 py-4 font-medium">Produto</th>
              <th className="px-6 py-4 font-medium">Valor</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Data</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-card/50 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-primary">{order.id}</td>
                <td className="px-6 py-4 text-sm">{order.cliente}</td>
                <td className="px-6 py-4 text-sm text-text-secondary">{order.produto}</td>
                <td className="px-6 py-4 text-sm font-semibold">{order.valor}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={cn("px-3 py-1 rounded-full text-[10px] font-bold uppercase", statusStyles[order.status])}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-text-secondary">{order.data}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};