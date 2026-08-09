import { Sidebar } from "../layout/Sidebar";
import { Search, Bell, Moon, User, Menu, LogOut } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";
import { useProfile } from "@/hooks/useProfile";
import { supabase } from "@/lib/supabase";
import { Outlet, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

export function DashboardShell() {
  const { isSidebarOpen, toggleSidebar } = useUIStore();
  const { profile, isLoading } = useProfile();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/login';
  };

  return (
    <div className="flex min-h-screen bg-background">
      <div className={cn("fixed inset-y-0 left-0 z-50 w-64 transform transition-transform lg:relative lg:translate-x-0", isSidebarOpen ? "translate-x-0" : "-translate-x-full")}>
        <Sidebar />
      </div>

      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-20 border-b border-border flex items-center justify-between px-8 bg-background/50 backdrop-blur-md sticky top-0 z-40">
          <button onClick={toggleSidebar} className="lg:hidden p-2 text-text-secondary"><Menu /></button>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-text-secondary">
              <Bell size={20} /><Moon size={20} />
            </div>
            <div className="flex items-center gap-3 pl-6 border-l border-border group relative">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-text-main">
                  {isLoading ? "Buscando..." : (profile?.full_name || "Usuário")}
                </p>
              </div>
              <button onClick={handleLogout} className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-danger/20 hover:text-danger transition-all">
                <User size={22} className="group-hover:hidden" />
                <LogOut size={22} className="hidden group-hover:block" />
              </button>
            </div>
          </div>
        </header>

        <div className="p-8 flex-1 overflow-y-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}