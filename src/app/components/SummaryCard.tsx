import { TrendingUp, Calendar } from 'lucide-react';

interface SummaryCardProps {
  title: string;
  amount: number;
  subtitle: string;
  icon: 'calendar' | 'year';
}

export function SummaryCard({ title, amount, subtitle, icon }: SummaryCardProps) {
  return (
    <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/80 backdrop-blur-sm rounded-2xl border border-slate-600 p-6 shadow-2xl hover:shadow-purple-500/10 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
          <h3 className="text-4xl font-bold text-white">
            ₹{amount.toFixed(2)}
          </h3>
        </div>
        <div className={`p-3 rounded-xl ${
          icon === 'calendar' 
            ? 'bg-purple-500/20 text-purple-400' 
            : 'bg-pink-500/20 text-pink-400'
        }`}>
          {icon === 'calendar' ? <Calendar size={24} /> : <TrendingUp size={24} />}
        </div>
      </div>
      <p className="text-slate-400 text-sm flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-green-400"></span>
        {subtitle}
      </p>
    </div>
  );
}
