import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { DollarSign, Users, ShoppingBag, BarChart3 } from "lucide-react";

// Importação dos seus componentes
import { DashboardShell } from "./components/dashboard/DashboardShell";
import { StatCard } from "./components/dashboard/StatCard";
import { RevenueChart } from "./components/dashboard/RevenueChart";
import { SalesDistribution } from "./components/dashboard/SalesDistribution";
import { OrdersTable } from "./components/dashboard/OrdersTable";

// Importação das suas páginas
import { ProductsPage } from "./pages/Products";

/**
 * COMPONENTE DE DASHBOARD (CONTEÚDO PRINCIPAL)
 * Movido para uma função interna para manter o App.tsx organizado, 
 * mas seguindo o seu código original.
 */
function DashboardHome() {
  return (
    <div className="max-w-[1400px] mx-auto space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold font-sora text-text-main">Dashboard</h1>
        <p className="text-text-secondary">Visão geral do seu negócio</p>
      </div>

      {/* 1. Cards de Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Receita Total" value="R$ 185.490" trend="+18.2%" icon={DollarSign} iconColor="text-primary" chartColor="primary" />
        <StatCard label="Usuários" value="2.543" trend="+12.4%" icon={Users} iconColor="text-secondary" chartColor="secondary" />
        <StatCard label="Pedidos" value="1.843" trend="+8.7%" icon={ShoppingBag} iconColor="text-warning" chartColor="warning" />
        <StatCard label="Conversão" value="3.27%" trend="+4.1%" icon={BarChart3} iconColor="text-success" chartColor="success" />
      </div>

      {/* 2. Gráficos Principais */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div className="lg:col-span-1">
          <SalesDistribution />
        </div>
      </div>

      {/* 3. Tabela e Atividades */}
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

/**
 * COMPONENTE APP (ORQUESTRADOR)
 */
function App() {
  return (
    <BrowserRouter>
      {/* 
        O DashboardShell envolve as rotas para que a Sidebar 
        não suma quando você trocar de página.
      */}
      <DashboardShell>
        <Routes>
          {/* Rota raiz: mostra o conteúdo do Dashboard que você criou */}
          <Route path="/" element={<DashboardHome />} />

          {/* Rota de produtos: mostra a página de CRUD que criamos anteriormente */}
          <Route path="/produtos" element={<ProductsPage />} />

          {/* Redirecionamento de segurança: se digitar qualquer URL errada, volta ao início */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </DashboardShell>
    </BrowserRouter>
  );
}

export default App;