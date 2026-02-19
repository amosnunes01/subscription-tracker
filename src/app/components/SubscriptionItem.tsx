import { Edit2, Trash2, Power } from 'lucide-react';
import type { Subscription } from '../App';

interface SubscriptionItemProps {
  subscription: Subscription;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onToggleActive: (id: string) => void;
  monthlyEquivalent: number;
}

const categoryEmojis: Record<string, string> = {
  Streaming: '🎬',
  Fitness: '💪',
  Software: '💻',
  Gaming: '🎮',
  Music: '🎵',
  News: '📰',
  'Cloud Storage': '☁️',
  Education: '📚',
  Productivity: '⚡',
  Other: '📦',
};

export function SubscriptionItem({
  subscription,
  onEdit,
  onDelete,
  onToggleActive,
  monthlyEquivalent,
}: SubscriptionItemProps) {
  const isHighCost = monthlyEquivalent >= 500;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div
      className={`bg-slate-700/50 rounded-xl p-4 border transition-all ${
        subscription.isActive
          ? 'border-slate-600 hover:border-purple-500/50'
          : 'border-slate-700 opacity-60'
      } ${isHighCost && subscription.isActive ? 'ring-2 ring-yellow-500/20' : ''}`}
    >
      <div className="flex items-start gap-4">
        {/* Icon/Emoji */}
        <div className="text-3xl flex-shrink-0">
          {categoryEmojis[subscription.category] || '📦'}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex-1">
              <h3 className={`font-semibold text-lg ${subscription.isActive ? 'text-white' : 'text-slate-400'}`}>
                {subscription.name}
              </h3>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <span className="text-xs px-2 py-1 bg-slate-600/50 text-slate-300 rounded-full">
                  {subscription.category}
                </span>
                <span className="text-xs px-2 py-1 bg-slate-600/50 text-slate-300 rounded-full">
                  {subscription.billingCycle === 'yearly' ? '📅 Yearly' : '📆 Monthly'}
                </span>
                {isHighCost && subscription.isActive && (
                  <span className="text-xs px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded-full">
                    ⚠️ High Cost
                  </span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1 flex-shrink-0">
              <button
                onClick={() => onToggleActive(subscription.id)}
                className={`p-2 rounded-lg transition-all ${
                  subscription.isActive
                    ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                    : 'bg-slate-600/50 text-slate-400 hover:bg-slate-600'
                }`}
                title={subscription.isActive ? 'Active' : 'Inactive'}
                aria-label={subscription.isActive ? 'Deactivate subscription' : 'Activate subscription'}
              >
                <Power size={16} />
              </button>
              <button
                onClick={() => onEdit(subscription.id)}
                className="p-2 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-all"
                aria-label="Edit subscription"
              >
                <Edit2 size={16} />
              </button>
              <button
                onClick={() => {
                  if (window.confirm(`Delete "${subscription.name}"?`)) {
                    onDelete(subscription.id);
                  }
                }}
                className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all"
                aria-label="Delete subscription"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>

          {/* Pricing Info */}
          <div className="flex flex-wrap items-center gap-4 text-sm mt-3">
            <div>
              <span className="text-slate-400">Cost: </span>
              <span className={`font-semibold ${subscription.isActive ? 'text-white' : 'text-slate-500'}`}>
                ₹{subscription.cost.toFixed(2)}
                <span className="text-slate-400 text-xs ml-1">
                  / {subscription.billingCycle === 'yearly' ? 'year' : 'month'}
                </span>
              </span>
            </div>
            {subscription.billingCycle === 'yearly' && (
              <div>
                <span className="text-slate-400">Monthly: </span>
                <span className={`font-semibold ${subscription.isActive ? 'text-purple-400' : 'text-slate-500'}`}>
                  ₹{monthlyEquivalent.toFixed(2)}
                </span>
              </div>
            )}
            <div>
              <span className="text-slate-400">Since: </span>
              <span className={`${subscription.isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                {formatDate(subscription.startDate)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
