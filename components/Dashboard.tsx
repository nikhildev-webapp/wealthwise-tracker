import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Transaction, TransactionType } from '../types';

interface DashboardProps {
  transactions: Transaction[];
  income: number;
}

const COLORS = {
  [TransactionType.EXPENSE]: '#ef4444',   // red-500
  [TransactionType.INVESTMENT]: '#10b981', // emerald-500
  [TransactionType.EMI]: '#f59e0b',       // amber-500
  'Savings': '#3b82f6'                    // blue-500
};

export const Dashboard: React.FC<DashboardProps> = ({ transactions, income }) => {
  
  const data = useMemo(() => {
    const summary = transactions.reduce(
      (acc, curr) => {
        acc[curr.type] = (acc[curr.type] || 0) + curr.amount;
        return acc;
      },
      { [TransactionType.EXPENSE]: 0, [TransactionType.INVESTMENT]: 0, [TransactionType.EMI]: 0 }
    );

    const totalSpent = summary[TransactionType.EXPENSE] + summary[TransactionType.INVESTMENT] + summary[TransactionType.EMI];
    const savings = Math.max(0, income - totalSpent);

    return [
      { name: 'Expenses', value: summary[TransactionType.EXPENSE], color: COLORS[TransactionType.EXPENSE] },
      { name: 'Investments', value: summary[TransactionType.INVESTMENT], color: COLORS[TransactionType.INVESTMENT] },
      { name: 'EMI/Debt', value: summary[TransactionType.EMI], color: COLORS[TransactionType.EMI] },
      { name: 'Remaining', value: savings, color: COLORS['Savings'] },
    ].filter(item => item.value > 0);
  }, [transactions, income]);

  const barData = useMemo(() => {
    // Grouping by Date (Simulated simple grouping for demo, ideally grouped by month/week)
    // Taking last 7 transactions for a trend view
    return transactions.slice(-7).map(t => ({
        name: new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        amount: t.amount,
        type: t.type
    }));
  }, [transactions]);

  if (transactions.length === 0 && income === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 bg-white rounded-2xl border border-slate-100 text-slate-400">
        <p>No data to display. Add income and transactions.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Distribution Chart */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Distribution</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Trend Chart */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Recent Activity Trend</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} tickFormatter={(value) => `$${value}`} />
              <Tooltip 
                cursor={{fill: '#f8fafc'}}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="amount" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};