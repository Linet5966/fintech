
import React from 'react';
import { FinancialProfile } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

interface DashboardProps {
  profile: FinancialProfile;
}

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

const Dashboard: React.FC<DashboardProps> = ({ profile }) => {
  const totalExpenses = profile.expenses.reduce((sum, e) => sum + e.amount, 0);
  const remainingBudget = profile.monthlyIncome - totalExpenses;
  const totalDebt = profile.debts.reduce((sum, d) => sum + d.balance, 0);
  const savingsRate = ((profile.monthlyIncome - totalExpenses) / profile.monthlyIncome * 100).toFixed(1);

  const expenseData = profile.expenses.map(e => ({
    name: e.category,
    value: e.amount
  }));

  const debtData = profile.debts.map(d => ({
    name: d.name,
    balance: d.balance
  }));

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-slate-900">Financial Snapshot</h2>
        <p className="text-slate-500">Your health at a glance based on latest data.</p>
      </header>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-sm font-medium text-slate-500 mb-1">Monthly Surplus</p>
          <p className="text-2xl font-bold text-slate-900">${remainingBudget.toLocaleString()}</p>
          <div className="mt-2 text-xs font-medium text-emerald-600">
            {savingsRate}% savings rate
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-sm font-medium text-slate-500 mb-1">Total Debt</p>
          <p className="text-2xl font-bold text-red-600">${totalDebt.toLocaleString()}</p>
          <div className="mt-2 text-xs font-medium text-slate-400">
            Avg Rate: {(profile.debts.reduce((acc, d) => acc + d.interestRate, 0) / (profile.debts.length || 1)).toFixed(1)}%
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-sm font-medium text-slate-500 mb-1">Current Savings</p>
          <p className="text-2xl font-bold text-indigo-600">${profile.currentSavings.toLocaleString()}</p>
          <div className="mt-2 text-xs font-medium text-slate-400">
            {((profile.currentSavings / profile.savingsGoal) * 100).toFixed(1)}% of goal
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-sm font-medium text-slate-500 mb-1">Goal Progress</p>
          <div className="mt-2 w-full bg-slate-100 rounded-full h-2">
            <div 
              className="bg-indigo-600 h-2 rounded-full transition-all duration-500" 
              style={{ width: `${Math.min((profile.currentSavings / profile.savingsGoal) * 100, 100)}%` }}
            ></div>
          </div>
          <p className="mt-2 text-xs font-medium text-slate-500 text-right">Target: ${profile.savingsGoal.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Spending Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Spending Breakdown</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {expenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Debt Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Debt Portfolio</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={debtData}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="balance" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
