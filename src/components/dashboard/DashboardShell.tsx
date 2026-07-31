import { Sidebar } from "../layout/Sidebar";
import { Search, Bell, Moon, User } from "lucide-react";
import React from "react"; // Adicione o import do React se necessário

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-20 border-b border-border flex items-center justify-between px-8 bg-background/50 backdrop-blur-md sticky top-0 z-50">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
            <input 
              type="text" 
              placeholder="Buscar aqui... (Ctrl + K)"
              className="w-full bg-surface border border-border rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-text-secondary">
              <button className="relative p-2 hover:bg-surface rounded-lg transition-colors">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full border-2 border-background"></span>
              </button>
              <button className="p-2 hover:bg-surface rounded-lg transition-colors">
                <Moon size={20} />
              </button>
            </div>

            <div className="flex items-center gap-3 pl-6 border-l border-border">
              <div className="text-right">
                <p className="text-sm font-semibold">Ana Silva</p>
                <p className="text-xs text-text-secondary">Admin</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center overflow-hidden">
                 <User size={24} className="text-text-secondary" />
              </div>
            </div>
          </div>
        </header>

        {/* Content Area - É AQUI que as páginas aparecem */}
        <div className="p-8 overflow-y-auto flex-1">
          {children}
        </div>
      </main>
    </div>
  );
}