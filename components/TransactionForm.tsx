import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { Transaction, TransactionType } from '../types';

interface TransactionFormProps {
  onAddTransaction: (transaction: Transaction) => void;
}

const CATEGORIES = {
  [TransactionType.EXPENSE]: [
    'Food & Dining', 'Groceries', 'Transportation', 'Housing', 'Utilities', 
    'Entertainment', 'Healthcare', 'Shopping', 'Personal Care', 'Education', 
    'Travel', 'Subscriptions', 'Miscellaneous'
  ],
  [TransactionType.INVESTMENT]: [
    'Stocks', 'Mutual Funds', 'Real Estate', 'Gold/Silver', 'Fixed Deposit', 
    'Crypto', 'Retirement Fund', 'Bonds', 'ETFs'
  ],
  [TransactionType.EMI]: [
    'Home Loan', 'Car Loan', 'Personal Loan', 'Credit Card EMI', 
    'Education Loan', 'Mortgage', 'Gadget EMI'
  ]
};

export const TransactionForm: React.FC<TransactionFormProps> = ({ onAddTransaction }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount || !category) return;

    const newTransaction: Transaction = {
      id: Math.random().toString(36).substring(7),
      description,
      amount: parseFloat(amount),
      type,
      category,
      date: new Date().toISOString(),
    };

    onAddTransaction(newTransaction);
    setDescription('');
    setAmount('');
    setCategory('');
    // Keep the type same for convenience
  };

  const handleTypeChange = (newType: TransactionType) => {
    setType(newType);
    setCategory(''); // Clear category when type changes to avoid mismatch
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
        <PlusCircle className="w-5 h-5 text-blue-600" />
        Add Entry
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
          <div className="grid grid-cols-3 gap-2">
            {Object.values(TransactionType).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => handleTypeChange(t)}
                className={`py-2 px-3 text-sm font-medium rounded-lg border capitalize transition-colors ${
                  type === t
                    ? 'bg-blue-50 border-blue-200 text-blue-700'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
          <input
            list="category-options"
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Select or type category"
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            required
          />
          <datalist id="category-options">
            {CATEGORIES[type].map((cat) => (
              <option key={cat} value={cat} />
            ))}
          </datalist>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. Weekly Grocery, Tesla Stock"
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Amount</label>
          <div className="relative">
            <span className="absolute left-3 top-2 text-slate-400">$</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              min="0.01"
              step="0.01"
              className="w-full pl-8 pr-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-lg transition-colors shadow-lg shadow-slate-900/20 active:scale-[0.98]"
        >
          Add Transaction
        </button>
      </form>
    </div>
  );
};