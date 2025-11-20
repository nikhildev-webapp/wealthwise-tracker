export enum TransactionType {
  EXPENSE = 'expense',
  INVESTMENT = 'investment',
  EMI = 'emi'
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  description: string;
  date: string;
  category: string;
}

export interface FinancialSummary {
  totalIncome: number;
  totalExpenses: number;
  totalInvestment: number;
  totalEMI: number;
  balance: number;
}