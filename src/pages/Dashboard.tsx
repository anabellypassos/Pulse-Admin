import { useMemo } from 'react';
import { 
  DollarSign, 
  Users, 
  ShoppingBag, 
  BarChart3, 
  Clock, 
  Loader2, 
  Zap 
} from "lucide-react";
import { useNavigate } from 'react-router-dom'; // 1. Importar o hook de navegação
import { toast } from 'sonner'; // Feedback visual

// Componentes da UI
import { StatCard } from "@/components/dashboard/StatCard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { SalesDistribution } from "@/components/dashboard/SalesDistribution";
import { OrdersTable } from "@/components/dashboard/OrdersTable";

// Hooks de Dados
import { useOrders } from '@/hooks/useOrders';
import { useUsers } from '@/hooks/useUsers';

export function DashboardPage() {
  const navigate = useNavigate(); // 2. Inicializar o navegador
  const { query: ordersQuery } = useOrders();
  const { data: users, isLoading: loadingUsers } = useUsers();

  const dashboardStats = useMemo(() => {
    const orders = ordersQuery.data || [];
    const usersCount = users?.length || 0;

    const totalRevenue = orders.reduce((acc, order) => acc + Number(order.valor), 0);
    const conversionRate = usersCount > 0 ? (orders.length / usersCount) * 100 : 0;

    const revenueByDay = orders.reduce((acc: Record<string, number>, order) => {
      const date = new Date(order.data!).toLocaleDateString('pt-BR', { 
        day: '2-digit', month: '2-digit' 
      });
      acc[date] = (acc[date] || 0) + Number(order.valor);
      return acc;
    }, {});

    const chartData = Object.keys(revenueByDay)
      .map(date => ({ name: date, total: revenueByDay[date] }))
      .sort((a, b) => a.name.localeCompare(b.name));

    return {
      totalRevenue,
      ordersCount: orders.length,
      usersCount,
      conversionRate: conversionRate.toFixed(1) + "%",
      chartData
    };
  }, [ordersQuery.data, users]);

  // 3. Função para lidar com a geração do relatório
  const handleGenerateReport = () => {
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 800)), // Simula um processamento rápido
      {
        loading: 'Consolidando dados...',
        success: () => {
          navigate('/relatorios'); // Redireciona para a página de relatórios real
          return 'Relatório consolidado com sucesso!';
        },
        error: 'Erro ao gerar relatório.',
      }
    );
  };

  if (ordersQuery.isLoading || loadingUsers) {
    return (
      <div className="h-[70vh] w-full flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-primary" size={48} />
        <p className="text-text-secondary font-medium animate-pulse">Sincronizando Pulse Admin...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* CABEÇALHO DINÂMICO */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-sora text-text-main">Dashboard</h1>
          <p className="text-text-secondary">Visão geral do seu negócio em tempo real.</p>
        </div>
        
        <div className="flex items-center gap-3 bg-surface border border-border px-4 py-2 rounded-2xl shadow-sm">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
          <span className="text-xs font-semibold text-text-secondary">Live do Supabase</span>
        </div>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Receita Total" 
          value={new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(dashboardStats.totalRevenue)} 
          trend="+18.2%" 
          icon={DollarSign} 
          variant="primary" 
        />
        <StatCard 
          label="Usuários" 
          value={dashboardStats.usersCount.toString()} 
          trend="+12.4%" 
          icon={Users} 
          variant="secondary" 
        />
        <StatCard 
          label="Pedidos" 
          value={dashboardStats.ordersCount.toString()} 
          trend="+8.7%" 
          icon={ShoppingBag} 
          variant="warning" 
        />
        <StatCard 
          label="Conversão" 
          value={dashboardStats.conversionRate} 
          trend="+4.1%" 
          icon={BarChart3} 
          variant="success" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart customData={dashboardStats.chartData} />
        </div>
        <div className="lg:col-span-1">
          <SalesDistribution />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <OrdersTable /> 
        </div>
        
        {/* CARD DE STATUS RÁPIDO */}
        <div className="bg-surface border border-border p-6 rounded-3xl flex flex-col gap-6">
          <h3 className="text-lg font-bold font-sora text-text-main flex items-center gap-2">
            <Zap size={20} className="text-warning" /> Status do Sistema
          </h3>
          
          <div className="space-y-4">
             <div className="p-4 bg-card/50 rounded-2xl border border-border flex items-center gap-4 transition-all hover:border-primary/30 cursor-default">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-text-main">Último Sincronismo</p>
                  <p className="text-[10px] text-text-secondary uppercase">Há poucos segundos</p>
                </div>
             </div>

             <div className="p-4 bg-card/50 rounded-2xl border border-border flex items-center gap-4 transition-all hover:border-success/30 cursor-default">
                <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center text-success">
                  <Zap size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-text-main">Performance</p>
                  <p className="text-[10px] text-text-secondary uppercase">API Latency: 45ms</p>
                </div>
             </div>
          </div>

          {/* 4. BOTÃO FUNCIONAL */}
          <button 
            onClick={handleGenerateReport}
            className="mt-auto w-full py-3 bg-primary text-white rounded-2xl font-bold hover:brightness-110 transition-all active:scale-95 shadow-lg shadow-primary/20"
          >
            Gerar Relatório Completo
          </button>
        </div>
      </div>
    </div>
  );
}