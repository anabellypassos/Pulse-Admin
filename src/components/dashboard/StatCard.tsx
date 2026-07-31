import { type LucideIcon, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  trend: string;
  icon: LucideIcon;
  iconColor: string;
  chartColor: string; 
}

export function StatCard({ 
  label, 
  value, 
  trend, 
  icon: Icon, 
  iconColor, 
  chartColor // 2. Corrigindo o erro 6133: Usando a variável
}: StatCardProps) {
  
  // Mapeamento de cores para o gradiente (Engenharia de Estilo)
  const chartGradients: Record<string, string> = {
    primary: "via-primary/20",
    secondary: "via-secondary/20",
    warning: "via-warning/20",
    success: "via-success/20",
  };

  return (
    <div className="bg-surface border border-border p-6 rounded-2xl flex flex-col gap-4 relative overflow-hidden group hover:border-primary/50 transition-colors">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-text-secondary text-sm font-medium">{label}</p>
          <h3 className="text-2xl font-bold mt-1 font-sora">{value}</h3>
        </div>
        <div className={cn("p-2 rounded-xl bg-opacity-10", iconColor.replace('text-', 'bg-'))}>
          <Icon className={iconColor} size={24} />
        </div>
      </div>
      
      <div className="flex items-center gap-2 text-success text-xs font-medium">
        <TrendingUp size={14} />
        <span>{trend}</span>
      </div>

      {/* 
        Ajuste: Agora usamos 'chartColor' para definir a cor do detalhe inferior,
        resolvendo o erro de variável não utilizada.
      */}
      <div className={cn(
        "absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity",
        chartGradients[chartColor] || "via-primary/20"
      )} />
    </div>
  );
}