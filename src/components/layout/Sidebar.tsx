import { NavLink } from "react-router-dom"; // Importante para a navegação SPA
import { 
  LayoutDashboard, BarChart3, Users, ShoppingCart, 
  Package, DollarSign, FileText, Settings, Rocket 
} from "lucide-react";
import { cn } from "../../lib/utils";

// Definimos os caminhos (paths) para cada item do menu
const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: Package, label: "Produtos", path: "/produtos" },
  { icon: BarChart3, label: "Analytics", path: "/analytics" },
  { icon: Users, label: "Usuários", path: "/usuarios" },
  { icon: ShoppingCart, label: "Pedidos", path: "/pedidos" },
  { icon: DollarSign, label: "Financeiro", path: "/financeiro" },
  { icon: FileText, label: "Relatórios", path: "/relatorios" },
  { icon: Settings, label: "Configurações", path: "/configuracoes" },
];

export function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-surface border-r border-border flex flex-col p-4">
      {/* Logo */}
      <div className="flex items-center gap-2 px-2 mb-8">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <span className="text-white font-bold">P</span>
        </div>
        <h1 className="text-xl font-bold font-sora text-text-main">
          Pulse <span className="text-primary">Admin</span>
        </h1>
      </div>

      {/* Menu com NavLink */}
      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            // O NavLink nos dá a propriedade 'isActive' automaticamente baseada na URL
            className={({ isActive }) => cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
              isActive 
                ? "bg-primary text-white shadow-lg shadow-primary/20" 
                : "text-text-secondary hover:bg-card hover:text-white"
            )}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Upgrade Pro Card (Estático) */}
      <div className="mt-auto p-4 bg-card border border-border rounded-2xl relative overflow-hidden group">
        <div className="absolute -right-2 -top-2 text-primary/10 group-hover:scale-110 transition-transform">
           <Rocket size={80} />
        </div>
        <p className="text-sm font-semibold mb-3 relative z-10 text-text-main">Upgrade Pro</p>
        <button className="w-full py-2 bg-primary hover:bg-primary/90 text-white text-xs rounded-lg transition-colors relative z-10 font-bold active:scale-95">
          Ver Planos
        </button>
      </div>
    </aside>
  );
}