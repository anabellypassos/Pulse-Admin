// src/components/dashboard/RevenueChart.tsx
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: '12/05', value: 10000 },
  { name: '13/05', value: 15000 },
  // ... rest of data
];

export function RevenueChart() {
  return (
    <div className="h-[300px] w-full bg-card p-6 rounded-xl border border-border">
      <h3 className="text-text-main font-sora mb-4">Receita nos últimos 7 dias</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4F7CFF" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#4F7CFF" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} />
          <YAxis stroke="#9CA3AF" fontSize={12} />
          <Tooltip contentStyle={{ backgroundColor: '#131A2E', borderColor: '#2B3550' }} />
          <Area type="monotone" dataKey="value" stroke="#4F7CFF" fillOpacity={1} fill="url(#colorValue)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}