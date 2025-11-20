import { GoogleGenAI } from "@google/genai";
import { Transaction, TransactionType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFinancialAdvice = async (
  income: number,
  transactions: Transaction[]
): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API Key is missing. Please configure your environment.";
  }

  const summary = transactions.reduce(
    (acc, curr) => {
      acc[curr.type] = (acc[curr.type] || 0) + curr.amount;
      return acc;
    },
    { [TransactionType.EXPENSE]: 0, [TransactionType.INVESTMENT]: 0, [TransactionType.EMI]: 0 }
  );

  const totalSpent =
    summary[TransactionType.EXPENSE] +
    summary[TransactionType.INVESTMENT] +
    summary[TransactionType.EMI];

  const prompt = `
    Act as a strict but helpful financial advisor. 
    Analyze the following financial data for this month:
    
    - Monthly Income: $${income}
    - Total Expenses (Needs/Wants): $${summary[TransactionType.EXPENSE]}
    - Total Investments: $${summary[TransactionType.INVESTMENT]}
    - Total EMI (Debt): $${summary[TransactionType.EMI]}
    - Remaining Balance: $${income - totalSpent}
    
    Transaction Details (Last 5):
    ${transactions.slice(0, 5).map(t => `- ${t.type.toUpperCase()}: $${t.amount} [Category: ${t.category}] on ${t.description}`).join('\n')}

    Provide a brief, bulleted list (max 3 points) of actionable advice or observations. 
    Look at the categories to provide specific spending or saving advice.
    Focus on ratios (e.g., 50/30/20 rule) and potential risks.
    Keep the tone professional and encouraging.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are a financial expert specializing in personal finance optimization.",
        temperature: 0.7,
      }
    });
    return response.text || "No insights available at this time.";
  } catch (error) {
    console.error("Error fetching Gemini insights:", error);
    return "Unable to generate insights due to an error. Please try again later.";
  }
};