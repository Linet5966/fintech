
import React, { useState } from 'react';
import { FinancialProfile, Expense } from '../types';
import { parseRawTransactions } from '../services/geminiService';

interface DataEntryProps {
  profile: FinancialProfile;
  onUpdate: (profile: FinancialProfile) => void;
}

const CATEGORIES = [
  'Groceries',
  'Transport',
  'Utilities',
  'Rent',
  'Petrol/Fuel',
  'Stock/Inventory',
  'Repairs',
  'Personal',
  'Others'
];

const DataEntry: React.FC<DataEntryProps> = ({ profile, onUpdate }) => {
  const [income, setIncome] = useState(profile.monthlyIncome.toString());
  const [savings, setSavings] = useState(profile.currentSavings.toString());
  const [goal, setGoal] = useState(profile.savingsGoal.toString());
  
  // Manual Entry State
  const [manualAmount, setManualAmount] = useState('');
  const [manualCategory, setManualCategory] = useState(CATEGORIES[0]);
  const [manualDate, setManualDate] = useState(new Date().toISOString().split('T')[0]);

  const [rawText, setRawText] = useState('');
  const [isParsing, setIsParsing] = useState(false);

  const handleBasicUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({
      ...profile,
      monthlyIncome: parseFloat(income) || 0,
      currentSavings: parseFloat(savings) || 0,
      savingsGoal: parseFloat(goal) || 0,
    });
    alert('Base profile updated successfully!');
  };

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualAmount || parseFloat(manualAmount) <= 0) return;

    const newExpense: Expense = {
      id: Math.random().toString(36).substr(2, 9),
      amount: parseFloat(manualAmount),
      category: manualCategory,
      date: manualDate
    };

    onUpdate({
      ...profile,
      expenses: [newExpense, ...profile.expenses]
    });

    setManualAmount('');
    alert('Expense added!');
  };

  const handleSmartImport = async () => {
    if (!rawText.trim()) return;
    setIsParsing(true);
    try {
      const newExpenses = await parseRawTransactions(rawText);
      onUpdate({
        ...profile,
        expenses: [...newExpenses, ...profile.expenses]
      });
      setRawText('');
      alert(`Successfully imported ${newExpenses.length} transactions!`);
    } catch (error) {
      console.error(error);
      alert('Failed to parse text. Please check your internet connection and try again.');
    } finally {
      setIsParsing(false);
    }
  };

  const removeExpense = (id: string) => {
    onUpdate({
      ...profile,
      expenses: profile.expenses.filter(e => e.id !== id)
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-black text-slate-900">Manage Finances</h2>
        <p className="text-slate-500">Keep your data fresh for the best AI advice.</p>
      </header>

      {/* Fundamental Data */}
      <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
          <span className="text-xl">📊</span> Fundamental Profile
        </h3>
        <form onSubmit={handleBasicUpdate} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Monthly Income (KES)</label>
            <input 
              type="number" 
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-indigo-600 rounded-xl outline-none transition-all font-bold"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Current Savings (KES)</label>
            <input 
              type="number" 
              value={savings}
              onChange={(e) => setSavings(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-indigo-600 rounded-xl outline-none transition-all font-bold"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Savings Goal (KES)</label>
            <input 
              type="number" 
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-indigo-600 rounded-xl outline-none transition-all font-bold"
            />
          </div>
          <div className="md:col-span-3 flex justify-end">
            <button type="submit" className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-black transition-all shadow-md">
              Update Profile
            </button>
          </div>
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Manual Entry */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 space-y-6">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <span className="text-xl">✍️</span> Manual Expense
          </h3>
          <form onSubmit={handleManualAdd} className="space-y-4">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-400 uppercase">Amount (KES)</label>
              <input 
                type="number"
                value={manualAmount}
                onChange={(e) => setManualAmount(e.target.value)}
                placeholder="0.00"
                className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-indigo-600 rounded-xl outline-none font-bold"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-400 uppercase">Category</label>
                <select 
                  value={manualCategory}
                  onChange={(e) => setManualCategory(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-indigo-600 rounded-xl outline-none font-bold appearance-none cursor-pointer"
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-400 uppercase">Date</label>
                <input 
                  type="date"
                  value={manualDate}
                  onChange={(e) => setManualDate(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-indigo-600 rounded-xl outline-none font-bold"
                />
              </div>
            </div>
            <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
              Add Expense
            </button>
          </form>
        </div>

        {/* Smart Import */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span className="text-xl">✨</span> AI Smart Import
          </h3>
          <p className="text-sm text-slate-500 mb-4 italic">"Paste bank SMS or lists like: Lunch 200, Petrol 500 yesterday, Soap 50..."</p>
          <textarea 
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder="Describe your spending here..."
            className="flex-1 w-full min-h-[120px] p-4 bg-slate-50 border-2 border-transparent focus:border-amber-400 rounded-2xl outline-none transition-all mb-4 text-sm font-medium"
          />
          <button 
            onClick={handleSmartImport}
            disabled={isParsing || !rawText.trim()}
            className="w-full bg-amber-500 text-white py-4 rounded-xl font-black text-lg hover:bg-amber-600 transition-all shadow-lg shadow-amber-100 disabled:opacity-50"
          >
            {isParsing ? 'Processing...' : 'Auto-Categorize'}
          </button>
        </div>
      </div>

      {/* Expenses List */}
      <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-slate-800">Recent Transactions</h3>
          <span className="text-xs font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full uppercase tracking-tighter">
            Total Items: {profile.expenses.length}
          </span>
        </div>
        
        {profile.expenses.length === 0 ? (
          <div className="py-12 text-center text-slate-300 font-medium italic">
            No expenses recorded yet. Try adding one above!
          </div>
        ) : (
          <div className="space-y-3">
            {profile.expenses.map(expense => (
              <div key={expense.id} className="group flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-xl">
                    {expense.category === 'Petrol/Fuel' ? '⛽' : 
                     expense.category === 'Stock/Inventory' ? '📦' :
                     expense.category === 'Repairs' ? '🛠️' :
                     expense.category === 'Groceries' ? '🛒' :
                     expense.category === 'Transport' ? '🚌' :
                     expense.category === 'Rent' ? '🏠' : '💸'}
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 leading-none mb-1">{expense.category}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{expense.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-black text-slate-900 text-lg">KES {expense.amount.toLocaleString()}</span>
                  <button 
                    onClick={() => removeExpense(expense.id)} 
                    className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                    title="Delete"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DataEntry;
