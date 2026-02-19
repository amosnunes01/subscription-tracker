import { SubscriptionItem } from './SubscriptionItem';
import type { Subscription } from '../App';

interface SubscriptionListProps {
  subscriptions: Subscription[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onToggleActive: (id: string) => void;
  calculateMonthlyEquivalent: (sub: Subscription) => number;
}

export function SubscriptionList({
  subscriptions,
  onEdit,
  onDelete,
  onToggleActive,
  calculateMonthlyEquivalent,
}: SubscriptionListProps) {
  return (
    <div className="space-y-3">
      {subscriptions.map((subscription) => (
        <SubscriptionItem
          key={subscription.id}
          subscription={subscription}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleActive={onToggleActive}
          monthlyEquivalent={calculateMonthlyEquivalent(subscription)}
        />
      ))}
    </div>
  );
}
