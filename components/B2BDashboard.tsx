
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const B2BDashboard: React.FC = () => {
  const dropoffData = [
    { name: 'Language', count: 100 },
    { name: 'Persona', count: 92 },
    { name: 'Onboarding', count: 75 },
    { name: 'Simulator', count: 42 },
    { name: 'Decision', count: 38 },
  ];

  const literacyData = [
    { name: 'High Understanding', value: 45 },
    { name: 'Gained Understanding', value: 35 },
    { name: 'Still Confused', value: 20 },
  ];

  const COLORS = ['#10b981', '#6366f1', '#f43f5e'];

  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Impact Dashboard</h2>
          <span className="text-xs bg-indigo-100 text-indigo-700 font-bold px-2 py-1 rounded">MOCK DATA FOR PORTFOLIO</span>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400 font-bold uppercase">Last 30 Days</p>
          <p className="text-xl font-bold text-slate-800">4.2k Unique Users</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <h3 className="font-bold text-slate-800">User Retention Funnel</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dropoffData}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <YAxis hide />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="count" fill="#6366f1" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-slate-500">
            Observation: 55% of users exit during Simulator stage. This suggests users may find loan costs discouraging (intended behavior).
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <h3 className="font-bold text-slate-800">Financial Literacy Outcome</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie 
                  data={literacyData} 
                  innerRadius={60} 
                  outerRadius={80} 
                  paddingAngle={5} 
                  dataKey="value"
                >
                  {literacyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 text-[10px] font-bold uppercase tracking-widest">
             <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Confident</div>
             <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-500"></span> Improved</div>
             <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500"></span> Lost</div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-8 rounded-3xl">
        <h4 className="font-bold mb-4 uppercase text-xs text-indigo-400">Social Value Analysis</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-2xl font-black">KES 1.2M</p>
            <p className="text-xs text-slate-400">Estimated predatory interest avoided by users.</p>
          </div>
          <div>
            <p className="text-2xl font-black">82%</p>
            <p className="text-xs text-slate-400">Users who now understand CRB blacklisting impact.</p>
          </div>
          <div>
            <p className="text-2xl font-black">1.5x</p>
            <p className="text-xs text-slate-400">Increase in SACCO membership inquiries vs Digital Loans.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default B2BDashboard;
