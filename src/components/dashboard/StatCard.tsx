import { type LucideIcon, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  trend: string;
  icon: LucideIcon;
  variant: 'primary' | 'secondary' | 'warning' | 'success';
}

export function StatCard({ label, value, trend, icon: Icon, variant }: StatCardProps) {
  
  // Mapeamento de estilos fixos (Engenharia de Estilo para Tailwind 4)
  const variants = {
    primary: {
      bg: "bg-primary/10",
      text: "text-primary",
      border: "via-primary/20"
    },
    secondary: {
      bg: "bg-secondary/10",
      text: "text-secondary",
      border: "via-secondary/20"
    },
    warning: {
      bg: "bg-warning/10",
      text: "text-warning",
      border: "via-warning/20"
    },
    success: {
      bg: "bg-success/10",
      text: "text-success",
      border: "via-success/20"
    }
  };

  const style = variants[variant];

  return (
    <div className="bg-surface border border-border p-6 rounded-3xl flex flex-col gap-4 relative overflow-hidden group hover:border-border/80 transition-all shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-text-secondary text-xs font-bold uppercase tracking-wider">{label}</p>
          <h3 className="text-2xl font-bold mt-2 font-sora text-text-main">{value}</h3>
        </div>
        
        <div className={cn("p-3 rounded-2xl flex items-center justify-center", style.bg)}>
          <Icon className={style.text} size={24} />
        </div>
      </div>
      
      <div className="flex items-center gap-2 text-success text-[11px] font-bold">
        <TrendingUp size={14} />
        <span>{trend}</span>
      </div>

      <div className={cn(
        "absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500",
        style.border
      )} />
    </div>
  );
}