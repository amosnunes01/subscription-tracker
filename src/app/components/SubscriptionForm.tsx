import { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import type { Subscription } from '../App';

interface SubscriptionFormProps {
  onSubmit: (data: Omit<Subscription, 'id'>) => void;
  initialData?: Subscription;
  isEditing: boolean;
  onCancel: () => void;
}

const categories = [
  'Streaming',
  'Fitness',
  'Software',
  'Gaming',
  'Music',
  'News',
  'Cloud Storage',
  'Education',
  'Productivity',
  'Other',
];

export function SubscriptionForm({
  onSubmit,
  initialData,
  isEditing,
  onCancel,
}: SubscriptionFormProps) {
  const [name, setName] = useState('');
  const [cost, setCost] = useState('');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [startDate, setStartDate] = useState('');
  const [category, setCategory] = useState('Other');
  const [errors, setErrors] = useState<{ name?: string; cost?: string }>({});

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setCost(initialData.cost.toString());
      setBillingCycle(initialData.billingCycle);
      setStartDate(initialData.startDate);
      setCategory(initialData.category);
    } else {
      resetForm();
    }
  }, [initialData]);

  const resetForm = () => {
    setName('');
    setCost('');
    setBillingCycle('monthly');
    setStartDate(new Date().toISOString().split('T')[0]);
    setCategory('Other');
    setErrors({});
  };

  const validate = (): boolean => {
    const newErrors: { name?: string; cost?: string } = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required';
    }

    const costNum = parseFloat(cost);
    if (!cost || isNaN(costNum) || costNum <= 0) {
      newErrors.cost = 'Cost must be greater than 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    onSubmit({
      name: name.trim(),
      cost: parseFloat(cost),
      billingCycle,
      startDate: startDate || new Date().toISOString().split('T')[0],
      category,
      isActive: initialData?.isActive ?? true,
    });

    if (!isEditing) {
      resetForm();
    }
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700 p-6 shadow-2xl sticky top-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">
          {isEditing ? '✏️ Edit Subscription' : '➕ Add Subscription'}
        </h2>
        {isEditing && (
          <button
            onClick={onCancel}
            className="text-slate-400 hover:text-white transition-colors"
            aria-label="Cancel editing"
          >
            <X size={24} />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
            Subscription Name *
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Netflix, Spotify..."
            className={`w-full bg-slate-700 text-white rounded-lg px-4 py-3 border ${
              errors.name ? 'border-red-500' : 'border-slate-600'
            } focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all`}
          />
          {errors.name && (
            <p className="text-red-400 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        {/* Cost */}
        <div>
          <label htmlFor="cost" className="block text-sm font-medium text-slate-300 mb-2">
            Cost *
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              ₹
            </span>
            <input
              type="number"
              id="cost"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              placeholder="0.00"
              step="0.01"
              min="0"
              className={`w-full bg-slate-700 text-white rounded-lg pl-8 pr-4 py-3 border ${
                errors.cost ? 'border-red-500' : 'border-slate-600'
              } focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all`}
            />
          </div>
          {errors.cost && (
            <p className="text-red-400 text-sm mt-1">{errors.cost}</p>
          )}
        </div>

        {/* Billing Cycle */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Billing Cycle *
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`py-3 px-4 rounded-lg font-medium transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('yearly')}
              className={`py-3 px-4 rounded-lg font-medium transition-all ${
                billingCycle === 'yearly'
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              Yearly
            </button>
          </div>
        </div>

        {/* Category */}
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-slate-300 mb-2">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-slate-700 text-white rounded-lg px-4 py-3 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Start Date */}
        <div>
          <label htmlFor="startDate" className="block text-sm font-medium text-slate-300 mb-2">
            Start Date
          </label>
          <input
            type="date"
            id="startDate"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full bg-slate-700 text-white rounded-lg px-4 py-3 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg shadow-purple-500/30 flex items-center justify-center gap-2"
        >
          <Plus size={20} />
          {isEditing ? 'Update Subscription' : 'Add Subscription'}
        </button>
      </form>
    </div>
  );
}
