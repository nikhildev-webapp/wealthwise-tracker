import React from 'react';
import { Transaction, TransactionType } from '../types';
import { TrendingDown, TrendingUp, Activity, Trash2 } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const getTypeIcon = (type: TransactionType) => {
  switch (type) {
    case TransactionType.EXPENSE:
      return <TrendingDown className="w-4 h-4 text-red-500" />;
    case TransactionType.INVESTMENT:
      return <TrendingUp className="w-4 h-4 text-emerald-500" />;
    case TransactionType.EMI:
      return <Activity className="w-4 h-4 text-amber-500" />;
  }
};

const getTypeStyles = (type: TransactionType) => {
    switch (type) {
      case TransactionType.EXPENSE:
        return 'bg-red-50 text-red-700 border-red-100';
      case TransactionType.INVESTMENT:
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case TransactionType.EMI:
        return 'bg-amber-50 text-amber-700 border-amber-100';
    }
  };

export const TransactionList: React.FC<TransactionListProps> = ({ transactions, onDelete }) => {
  if (transactions.length === 0) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
        <p className="text-slate-400 text-sm">No recent transactions found.</p>
      </div>
    );
  }

  // Sort by newest first
  const sortedTransactions = [...transactions].reverse();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 border-b border-slate-100">
        <h3 className="text-lg font-semibold text-slate-800">Recent Transactions</h3>
      </div>
      <div className="max-h-[500px] overflow-y-auto">
        {sortedTransactions.map((transaction) => (
          <div
            key={transaction.id}
            className="group flex items-center justify-between p-4 hover:bg-slate-50 transition-colors border-b last:border-0 border-slate-50"
          >
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-lg border ${getTypeStyles(transaction.type)}`}>
                {getTypeIcon(transaction.type)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-medium text-slate-800">{transaction.description}</p>
                  <span className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full border border-slate-200 font-medium">
                    {transaction.category}
                  </span>
                </div>
                <p className="text-xs text-slate-400 capitalize mt-0.5">
                  {new Date(transaction.date).toLocaleDateString()} • {transaction.type}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className={`font-semibold ${
                transaction.type === TransactionType.EXPENSE ? 'text-slate-900' : 
                transaction.type === TransactionType.INVESTMENT ? 'text-emerald-600' : 'text-amber-600'
              }`}>
                {transaction.type === TransactionType.EXPENSE ? '-' : ''}
                ${transaction.amount.toFixed(2)}
              </span>
              <button 
                onClick={() => onDelete(transaction.id)}
                className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-400 hover:text-red-500 transition-all"
                aria-label="Delete transaction"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};