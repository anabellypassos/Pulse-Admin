import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Produtos', value: 35, color: '#4F7CFF' },
  { name: 'Serviços', value: 25, color: '#32D4FF' },
  { name: 'Assinaturas', value: 20, color: '#8B5CF6' },
  { name: 'Cursos', value: 12, color: '#FACC15' },
  { name: 'Outros', value: 8, color: '#9CA3AF' },
];

export function SalesDistribution() {
  return (
    <div className="bg-surface border border-border p-6 rounded-2xl h-full flex flex-col">
      <h3 className="text-lg font-bold font-sora mb-6">Distribuição de vendas</h3>
      
      <div className="flex-1 min-h-[200px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: '#1B233A', border: '1px solid #2B3550', borderRadius: '12px' }}
            />
          </PieChart>
        </ResponsiveContainer>
        
        {/* Texto central do Donut */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-xs text-text-secondary">Total</span>
          <span className="text-xl font-bold">1.843</span>
        </div>
      </div>

      <div className="mt-6 space-y-2">
        {data.map((item) => (
          <div key={item.name} className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-text-secondary">{item.name}</span>
            </div>
            <span className="font-semibold">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}