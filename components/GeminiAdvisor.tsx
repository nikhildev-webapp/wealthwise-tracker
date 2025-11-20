import React, { useState } from 'react';
import { Sparkles, RefreshCw, Lightbulb } from 'lucide-react';
import { getFinancialAdvice } from '../services/geminiService';
import { Transaction } from '../types';

interface GeminiAdvisorProps {
  income: number;
  transactions: Transaction[];
}

export const GeminiAdvisor: React.FC<GeminiAdvisorProps> = ({ income, transactions }) => {
  const [advice, setAdvice] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleGetAdvice = async () => {
    if (!process.env.API_KEY) {
        alert("Please set your REACT_APP_GEMINI_API_KEY in the .env file.");
        return;
    }
    setLoading(true);
    try {
      const result = await getFinancialAdvice(income, transactions);
      setAdvice(result);
    } catch (error) {
      console.error(error);
      setAdvice("Sorry, I couldn't analyze your data right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-indigo-400 opacity-20 rounded-full -ml-10 -mb-10 blur-xl"></div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-300" />
            <h3 className="text-lg font-semibold">AI Financial Insights</h3>
          </div>
          <button
            onClick={handleGetAdvice}
            disabled={loading}
            className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors disabled:opacity-50"
            title="Refresh Analysis"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {!advice && !loading && (
          <div className="text-indigo-100 text-sm mb-4">
            Click the refresh button to get personalized financial advice based on your current spending habits.
          </div>
        )}

        {loading && (
          <div className="animate-pulse space-y-3 py-2">
            <div className="h-2 bg-white/20 rounded w-3/4"></div>
            <div className="h-2 bg-white/20 rounded w-5/6"></div>
            <div className="h-2 bg-white/20 rounded w-1/2"></div>
          </div>
        )}

        {advice && !loading && (
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm border border-white/10">
            <div className="flex gap-3">
                <Lightbulb className="w-5 h-5 text-yellow-300 flex-shrink-0 mt-1" />
                <div className="prose prose-invert prose-sm max-w-none text-indigo-50">
                    <div className="whitespace-pre-line leading-relaxed text-sm">{advice}</div>
                </div>
            </div>
          </div>
        )}
        
        <button 
            onClick={handleGetAdvice}
            className="mt-4 w-full py-2 bg-white text-indigo-600 font-semibold rounded-lg text-sm hover:bg-indigo-50 transition-colors shadow-md"
        >
            {advice ? 'Update Analysis' : 'Analyze My Finances'}
        </button>
      </div>
    </div>
  );
};
