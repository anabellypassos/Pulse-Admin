import { DollarSign, Users, ShoppingBag, BarChart3 } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { SalesDistribution } from "@/components/dashboard/SalesDistribution";
import { OrdersTable } from "@/components/dashboard/OrdersTable";

export function DashboardPage() {
  return (
    <div className="max-w-[1400px] mx-auto space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold font-sora">Dashboard</h1>
        <p className="text-text-secondary">Visão geral do seu negócio</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Receita Total" value="R$ 185.490" trend="+18.2%" icon={DollarSign} iconColor="text-primary" chartColor="primary" />
        <StatCard label="Usuários" value="2.543" trend="+12.4%" icon={Users} iconColor="text-secondary" chartColor="secondary" />
        <StatCard label="Pedidos" value="1.843" trend="+8.7%" icon={ShoppingBag} iconColor="text-warning" chartColor="warning" />
        <StatCard label="Conversão" value="3.27%" trend="+4.1%" icon={BarChart3} iconColor="text-success" chartColor="success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div className="lg:col-span-1">
          <SalesDistribution />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <OrdersTable />
        </div>
        <div className="bg-surface border border-border p-6 rounded-2xl">
          <h3 className="text-lg font-bold font-sora mb-6">Atividades recentes</h3>
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shrink-0">
                  <Users size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-text-main">Novo usuário cadastrado</p>
                  <p className="text-xs text-text-secondary">João Silva se cadastrou</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}