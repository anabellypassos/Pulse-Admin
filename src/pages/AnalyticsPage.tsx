import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { useAnalytics } from '@/hooks/useAnalytics'; 
import { Loader2, TrendingUp, Target, Zap, Globe } from 'lucide-react';

const COLORS = ['#4F7CFF', '#32D4FF', '#8B5CF6', '#FACC15', '#EF4444'];

export function AnalyticsPage() {
  const { data, isLoading } = useAnalytics();

  if (isLoading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-primary" size={40} />
        <p className="text-text-secondary animate-pulse">Processando BI...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-sora text-text-main">Analytics</h1>
        <p className="text-text-secondary text-sm">Desempenho de vendas baseado no banco de dados.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <div className="bg-surface border border-border p-4 md:p-6 rounded-2xl flex flex-col min-h-[350px] md:min-h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold flex items-center gap-2">
              <TrendingUp size={18} className="text-primary" /> Vendas por Mês
            </h3>
            <span className="text-[10px] bg-primary/10 text-primary px-2 py-1 rounded uppercase font-bold">Real-time</span>
          </div>

          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2B3550" vertical={false} />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9CA3AF', fontSize: 11 }}
                  interval="preserveStartEnd"
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9CA3AF', fontSize: 11 }}
                />
                <Tooltip
                  cursor={{ fill: '#1B233A' }}
                  contentStyle={{
                    backgroundColor: '#131A2E',
                    border: '1px solid #2B3550',
                    borderRadius: '12px',
                    fontSize: '12px'
                  }}
                  formatter={(value: any) =>
                    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(value))
                  }
                />
                <Bar dataKey="total" fill="#4F7CFF" radius={[6, 6, 0, 0]} barSize={30}>
                  {data?.chartData.map((_entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PERFORMANCE DE CANAIS */}
        <div className="bg-surface border border-border p-4 md:p-6 rounded-2xl">
          <h3 className="mb-6 font-bold flex items-center gap-2">
            <Target size={18} className="text-secondary" /> Performance de Canais
          </h3>

          <div className="space-y-3">
            {[
              { name: 'Google Ads', val: '+20%', icon: Globe, color: 'text-primary' },
              { name: 'Orgânico', val: '+19%', icon: Zap, color: 'text-warning' },
              { name: 'Social', val: '+18%', icon: Target, color: 'text-danger' },
              { name: 'Direto', val: '+15%', icon: TrendingUp, color: 'text-success' }
            ].map((item) => (
              <div key={item.name} className="flex items-center justify-between p-4 bg-card/50 rounded-xl border border-border group hover:border-primary/30 transition-all cursor-default">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg bg-background flex items-center justify-center ${item.color}`}>
                    <item.icon size={16} />
                  </div>
                  <span className="text-text-secondary text-sm font-medium">{item.name}</span>
                </div>
                <span className="font-bold text-white">{item.val}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}