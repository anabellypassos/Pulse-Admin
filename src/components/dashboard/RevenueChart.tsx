import { type FC } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

interface RevenueChartProps {
  customData?: {
    name: string;
    total: number;
  }[];
}

export const RevenueChart: FC<RevenueChartProps> = ({ customData }) => {
  // Dados de fallback caso o banco de dados esteja vazio
  const defaultData = [{ name: 'Sem dados', total: 0 }];
  
  // Usamos os dados reais se existirem
  const chartData = customData && customData.length > 0 ? customData : defaultData;

  return (
    <div className="bg-surface border border-border p-6 rounded-3xl h-[400px] w-full shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold font-sora text-text-main text-white">Evolução de Receita</h3>
        <span className="text-[10px] bg-primary/10 text-primary px-2 py-1 rounded uppercase font-bold tracking-wider">
          Real-time
        </span>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4F7CFF" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#4F7CFF" stopOpacity={0}/>
            </linearGradient>
          </defs>
          
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2B3550" />
          
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#9CA3AF', fontSize: 12 }} 
            dy={10}
          />
          
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#9CA3AF', fontSize: 12 }} 
          />
          
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#131A2E', 
              border: '1px solid #2B3550', 
              borderRadius: '12px' 
            }}
            itemStyle={{ color: '#4F7CFF' }}
            formatter={(value: any) => 
              new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(value))
            }
          />

          <Area 
            type="monotone" 
            dataKey="total" 
            stroke="#4F7CFF" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorTotal)" 
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};