import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import type { Subscription } from '../App';

interface SpendingChartProps {
  subscriptions: Subscription[];
  calculateMonthlyEquivalent: (sub: Subscription) => number;
}

const COLORS = [
  '#8b5cf6', // purple
  '#ec4899', // pink
  '#3b82f6', // blue
  '#10b981', // green
  '#f59e0b', // amber
  '#ef4444', // red
  '#6366f1', // indigo
  '#14b8a6', // teal
  '#f97316', // orange
  '#06b6d4', // cyan
];

export function SpendingChart({ subscriptions, calculateMonthlyEquivalent }: SpendingChartProps) {
  const activeSubscriptions = subscriptions.filter((sub) => sub.isActive);

  // Group by category
  const categoryData = activeSubscriptions.reduce((acc, sub) => {
    const category = sub.category;
    const monthly = calculateMonthlyEquivalent(sub);
    
    if (!acc[category]) {
      acc[category] = { category, monthly: 0, count: 0 };
    }
    
    acc[category].monthly += monthly;
    acc[category].count += 1;
    
    return acc;
  }, {} as Record<string, { category: string; monthly: number; count: number }>);

  const chartData = Object.values(categoryData)
    .sort((a, b) => b.monthly - a.monthly)
    .map((item) => ({
      category: item.category,
      amount: parseFloat(item.monthly.toFixed(2)),
      count: item.count,
    }));

  if (chartData.length === 0) {
    return null;
  }

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700 p-6 shadow-2xl">
      <h2 className="text-2xl font-bold text-white mb-6">Monthly Spending by Category</h2>
      <div className="w-full" style={{ height: '320px' }}>
        <ResponsiveContainer width="100%" height="100%" minHeight={320}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis 
              dataKey="category" 
              stroke="#94a3b8"
              tick={{ fill: '#94a3b8' }}
            />
            <YAxis 
              stroke="#94a3b8"
              tick={{ fill: '#94a3b8' }}
              tickFormatter={(value) => `₹${value}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #475569',
                borderRadius: '8px',
                color: '#f1f5f9',
              }}
              formatter={(value: number, name: string, props: any) => {
                return [
                  `₹${value.toFixed(2)}`,
                  `${props.payload.count} subscription${props.payload.count > 1 ? 's' : ''}`,
                ];
              }}
              labelStyle={{ color: '#cbd5e1' }}
            />
            <Legend 
              wrapperStyle={{ color: '#94a3b8' }}
              formatter={() => 'Monthly Cost'}
            />
            <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
