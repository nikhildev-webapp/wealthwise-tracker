import React, { useState, useEffect, useMemo } from 'react';
import { Transaction, TransactionType, FinancialSummary } from './types';
import { Dashboard } from './components/Dashboard';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { StatsCard } from './components/StatsCard';
import { GeminiAdvisor } from './components/GeminiAdvisor';
import { Wallet, TrendingDown, TrendingUp, Landmark, DollarSign, Settings } from 'lucide-react';

const App: React.FC = () => {
  // State
  const [income, setIncome] = useState<number>(5000); // Default 5000
  const [isEditingIncome, setIsEditingIncome] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([
    // Seed some initial data for better first impression
    { id: '1', type: TransactionType.EXPENSE, amount: 150, description: 'Grocery Shopping', category: 'Groceries', date: new Date(Date.now() - 86400000).toISOString() },
    { id: '2', type: TransactionType.INVESTMENT, amount: 500, description: 'S&P 500 Index', category: 'Stocks', date: new Date(Date.now() - 172800000).toISOString() },
    { id: '3', type: TransactionType.EMI, amount: 1200, description: 'Car Loan', category: 'Car Loan', date: new Date(Date.now() - 259200000).toISOString() },
    { id: '4', type: TransactionType.EXPENSE, amount: 60, description: 'Netflix & Spotify', category: 'Subscriptions', date: new Date(Date.now() - 345600000).toISOString() },
  ]);

  // Derived State
  const summary: FinancialSummary = useMemo(() => {
    const stats = transactions.reduce(
      (acc, curr) => {
        if (curr.type === TransactionType.EXPENSE) acc.totalExpenses += curr.amount;
        if (curr.type === TransactionType.INVESTMENT) acc.totalInvestment += curr.amount;
        if (curr.type === TransactionType.EMI) acc.totalEMI += curr.amount;
        return acc;
      },
      { totalExpenses: 0, totalInvestment: 0, totalEMI: 0 } as any
    );
    
    const totalOutflow = stats.totalExpenses + stats.totalInvestment + stats.totalEMI;
    return {
      totalIncome: income,
      totalExpenses: stats.totalExpenses,
      totalInvestment: stats.totalInvestment,
      totalEMI: stats.totalEMI,
      balance: income - totalOutflow
    };
  }, [income, transactions]);

  // Handlers
  const addTransaction = (transaction: Transaction) => {
    setTransactions(prev => [...prev, transaction]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const handleIncomeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (!isNaN(val)) setIncome(val);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-700">
              WealthWise
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm bg-slate-50 py-1.5 px-3 rounded-full border border-slate-200">
              <span className="text-slate-500">Monthly Budget:</span>
              {isEditingIncome ? (
                <input 
                  type="number" 
                  value={income} 
                  onChange={handleIncomeChange}
                  onBlur={() => setIsEditingIncome(false)}
                  autoFocus
                  className="w-24 bg-transparent border-b border-blue-500 outline-none font-semibold text-slate-900"
                />
              ) : (
                <span 
                  className="font-semibold text-slate-900 cursor-pointer hover:text-blue-600 border-b border-transparent hover:border-blue-300 transition-all"
                  onClick={() => setIsEditingIncome(true)}
                  title="Click to edit income"
                >
                  ${income.toLocaleString()}
                </span>
              )}
            </div>
            <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Top Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard 
                title="Remaining Balance" 
                amount={summary.balance} 
                icon={DollarSign} 
                colorClass={summary.balance >= 0 ? 'bg-blue-600' : 'bg-red-600'} 
                subtext={summary.balance < 0 ? 'Over budget' : 'Available to spend'}
            />
            <StatsCard 
                title="Total Expenses" 
                amount={summary.totalExpenses} 
                icon={TrendingDown} 
                colorClass="bg-red-500"
                subtext={`${Math.round((summary.totalExpenses / income) * 100)}% of income`}
            />
            <StatsCard 
                title="Investments" 
                amount={summary.totalInvestment} 
                icon={TrendingUp} 
                colorClass="bg-emerald-500"
                subtext={`${Math.round((summary.totalInvestment / income) * 100)}% of income`}
            />
            <StatsCard 
                title="EMI & Debt" 
                amount={summary.totalEMI} 
                icon={Landmark} 
                colorClass="bg-amber-500"
                subtext={`${Math.round((summary.totalEMI / income) * 100)}% of income`}
            />
        </div>

        {/* Middle Section: Charts + AI */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                <Dashboard transactions={transactions} income={income} />
            </div>
            <div className="space-y-8">
                 <GeminiAdvisor income={income} transactions={transactions} />
                 {/* Could put Budget Limits or Goals here later */}
            </div>
        </div>

        {/* Bottom Section: Input & List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
                <TransactionForm onAddTransaction={addTransaction} />
            </div>
            <div className="lg:col-span-2">
                <TransactionList transactions={transactions} onDelete={deleteTransaction} />
            </div>
        </div>

      </main>
    </div>
  );
};

export default App;