import { NavLink, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, BarChart3, Users, ShoppingCart, 
  Package, DollarSign, FileText, Settings, Rocket, LogOut, X 
} from "lucide-react"; // Adicionei o ícone X
import { cn } from "../../lib/utils";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { useUIStore } from "@/store/useUIStore"; 

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: Package, label: "Produtos", path: "/produtos" },
  { icon: BarChart3, label: "Analytics", path: "/analytics" },
  { icon: Users, label: "Usuários", path: "/usuarios" },
  { icon: ShoppingCart, label: "Pedidos", path: "/pedidos" },
  { icon: DollarSign, label: "Financeiro", path: "/financeiro" },
  { icon: FileText, label: "Relatórios", path: "/relatorios" },
];

export function Sidebar() {
  const navigate = useNavigate();
  const { closeSidebar } = useUIStore();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("Erro ao sair");
    } else {
      toast.success("Sessão encerrada!");
      navigate("/login");
    }
  };

  return (
    <aside className="w-64 h-screen bg-surface border-r border-border flex flex-col p-4 shrink-0 overflow-y-auto relative">
      
      <button 
        onClick={closeSidebar}
        className="lg:hidden absolute right-4 top-5 p-2 text-text-secondary hover:text-white hover:bg-card rounded-lg transition-all"
        title="Fechar menu"
      >
        <X size={20} />
      </button>

      {/* Logo */}
      <div className="flex items-center gap-2 px-2 mb-8 mt-2 lg:mt-0">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
          <span className="text-white font-bold">P</span>
        </div>
        <h1 className="text-xl font-bold font-sora text-text-main">
          Pulse <span className="text-primary">Admin</span>
        </h1>
      </div>

      {/* Menu de Navegação */}
      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            onClick={() => {
               if (window.innerWidth < 1024) closeSidebar();
            }}
            className={({ isActive }) => cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
              isActive 
                ? "bg-primary text-white shadow-lg shadow-primary/20" 
                : "text-text-secondary hover:bg-card hover:text-white"
            )}
          >
            <item.icon size={20} />
            <span className="font-medium text-sm">{item.label}</span>
          </NavLink>
        ))}

        {/* Botão de Sair (Logout) */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:bg-danger/10 hover:text-danger transition-all duration-200 mt-4 group"
        >
          <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
          <span className="font-medium text-sm">Sair do sistema</span>
        </button>
      </nav>

      {/* Upgrade Pro Card */}
      <div className="mt-8 p-4 bg-card border border-border rounded-2xl relative overflow-hidden group">
        <div className="absolute -right-2 -top-2 text-primary/10 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
           <Rocket size={80} />
        </div>
        <p className="text-sm font-semibold mb-3 relative z-10 text-text-main">Upgrade Pro</p>
        <button className="w-full py-2 bg-primary hover:bg-primary/90 text-white text-xs rounded-lg transition-colors relative z-10 font-bold active:scale-95 shadow-md">
          Ver Planos
        </button>
      </div>
    </aside>
  );
}