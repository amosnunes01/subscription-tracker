import { useState, useEffect } from 'react';
import { SubscriptionForm } from './components/SubscriptionForm';
import { SubscriptionList } from './components/SubscriptionList';
import { SummaryCard } from './components/SummaryCard';
import { SpendingChart } from './components/SpendingChart';

export interface Subscription {
  id: string;
  name: string;
  cost: number;
  billingCycle: 'monthly' | 'yearly';
  startDate: string;
  category: string;
  isActive: boolean;
}

type SortOption = 'name' | 'cost' | 'date';

export default function App() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('name');

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('subscriptions');
    if (stored) {
      try {
        setSubscriptions(JSON.parse(stored));
      } catch (error) {
        console.error('Failed to parse stored subscriptions:', error);
      }
    }
  }, []);

  // Save to localStorage whenever subscriptions change
  useEffect(() => {
    localStorage.setItem('subscriptions', JSON.stringify(subscriptions));
  }, [subscriptions]);

  const addSubscription = (subscription: Omit<Subscription, 'id'>) => {
    const newSub = {
      ...subscription,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    };
    setSubscriptions([...subscriptions, newSub]);
  };

  const updateSubscription = (id: string, updates: Partial<Subscription>) => {
    setSubscriptions(
      subscriptions.map((sub) =>
        sub.id === id ? { ...sub, ...updates } : sub
      )
    );
    setEditingId(null);
  };

  const deleteSubscription = (id: string) => {
    setSubscriptions(subscriptions.filter((sub) => sub.id !== id));
    if (editingId === id) {
      setEditingId(null);
    }
  };

  const toggleActive = (id: string) => {
    setSubscriptions(
      subscriptions.map((sub) =>
        sub.id === id ? { ...sub, isActive: !sub.isActive } : sub
      )
    );
  };

  const calculateMonthlyEquivalent = (sub: Subscription): number => {
    if (!sub.isActive) return 0;
    return sub.billingCycle === 'yearly' ? sub.cost / 12 : sub.cost;
  };

  const totalMonthly = subscriptions.reduce(
    (sum, sub) => sum + calculateMonthlyEquivalent(sub),
    0
  );

  const totalYearly = totalMonthly * 12;

  const sortedSubscriptions = [...subscriptions].sort((a, b) => {
    switch (sortBy) {
      case 'cost':
        return calculateMonthlyEquivalent(b) - calculateMonthlyEquivalent(a);
      case 'date':
        return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
      case 'name':
      default:
        return a.name.localeCompare(b.name);
    }
  });

  const editingSubscription = editingId
    ? subscriptions.find((sub) => sub.id === editingId)
    : undefined;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-2">
            💳 Subscription Tracker
          </h1>
          <p className="text-slate-400">
            Manage your recurring expenses and take control of your spending
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <SummaryCard
            title="Monthly Spending"
            amount={totalMonthly}
            subtitle={`${subscriptions.filter((s) => s.isActive).length} active subscriptions`}
            icon="calendar"
          />
          <SummaryCard
            title="Yearly Spending"
            amount={totalYearly}
            subtitle={`${subscriptions.length} total subscriptions`}
            icon="year"
          />
        </div>

        {/* Chart */}
        {subscriptions.filter((s) => s.isActive).length > 0 && (
          <div className="mb-8">
            <SpendingChart
              subscriptions={subscriptions}
              calculateMonthlyEquivalent={calculateMonthlyEquivalent}
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <SubscriptionForm
              onSubmit={
                editingId
                  ? (data) => updateSubscription(editingId, data)
                  : addSubscription
              }
              initialData={editingSubscription}
              isEditing={!!editingId}
              onCancel={() => setEditingId(null)}
            />
          </div>

          {/* List Section */}
          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700 p-6 shadow-2xl">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <h2 className="text-2xl font-bold text-white">
                  Your Subscriptions
                </h2>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-400">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="bg-slate-700 text-white text-sm rounded-lg px-3 py-1.5 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="name">Name</option>
                    <option value="cost">Cost</option>
                    <option value="date">Date</option>
                  </select>
                </div>
              </div>

              {subscriptions.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📱</div>
                  <p className="text-slate-400 text-lg mb-2">
                    No subscriptions yet
                  </p>
                  <p className="text-slate-500 text-sm">
                    Add your first subscription to get started
                  </p>
                </div>
              ) : (
                <SubscriptionList
                  subscriptions={sortedSubscriptions}
                  onEdit={setEditingId}
                  onDelete={deleteSubscription}
                  onToggleActive={toggleActive}
                  calculateMonthlyEquivalent={calculateMonthlyEquivalent}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
