
import React, { useState, useMemo } from 'react';
import { FinancialProfile } from '../types';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface SimulatorProps {
  profile: FinancialProfile;
}

const Simulator: React.FC<SimulatorProps> = ({ profile }) => {
  const [returnRate, setReturnRate] = useState(7);
  const [years, setYears] = useState(10);
  
  const totalExpenses = profile.expenses.reduce((sum, e) => sum + e.amount, 0);
  const monthlyContribution = profile.monthlyIncome - totalExpenses;

  const chartData = useMemo(() => {
    const data = [];
    let balance = profile.currentSavings;
    const monthlyRate = returnRate / 100 / 12;

    for (let month = 0; month <= years * 12; month++) {
      if (month % 12 === 0) {
        data.push({
          year: month / 12,
          balance: Math.round(balance)
        });
      }
      balance = (balance + monthlyContribution) * (1 + monthlyRate);
    }
    return data;
  }, [profile.currentSavings, monthlyContribution, returnRate, years]);

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-2xl font-bold text-slate-900">Future Growth Simulator</h2>
        <p className="text-slate-500">Project your wealth over time based on current surplus.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4">Simulation Params</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-2">EXPECTED ANNUAL RETURN ({returnRate}%)</label>
                <input 
                  type="range" min="0" max="15" step="0.5" 
                  value={returnRate} 
                  onChange={(e) => setReturnRate(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="flex justify-between text-[10px] font-bold text-slate-400 mt-1">
                  <span>Safe (2%)</span>
                  <span>Bullish (12%)</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-2">TIME HORIZON ({years} YEARS)</label>
                <input 
                  type="range" min="1" max="40" 
                  value={years} 
                  onChange={(e) => setYears(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>

              <div className="pt-4 border-t border-slate-100">
                <p className="text-xs text-slate-500 mb-1">Monthly Surplus</p>
                <p className="text-xl font-bold text-indigo-600">${monthlyContribution.toLocaleString()}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-indigo-600 p-6 rounded-2xl text-white">
            <p className="text-xs font-bold text-indigo-200 uppercase mb-1">Terminal Wealth</p>
            <p className="text-3xl font-bold">${chartData[chartData.length - 1]?.balance.toLocaleString()}</p>
            <p className="text-xs text-indigo-100 mt-2">In {years} years, assuming consistent contributions and {returnRate}% returns.</p>
          </div>
        </div>

        <div className="lg:col-span-3 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
           <div className="h-[450px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="year" axisLine={false} tickLine={false} label={{ value: 'Years', position: 'insideBottomRight', offset: -5 }} />
                <YAxis axisLine={false} tickLine={false} tickFormatter={(val) => `$${val/1000}k`} />
                <Tooltip 
                  formatter={(value: any) => [`$${value.toLocaleString()}`, 'Projected Balance']}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="balance" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
              </AreaChart>
            </ResponsiveContainer>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Simulator;
