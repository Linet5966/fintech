
import React, { useState, useMemo } from 'react';
import { AccessibilitySettings } from '../types';
import AudioInstruction from './AudioInstruction';

const HustleTracker: React.FC<{ settings: AccessibilitySettings }> = ({ settings }) => {
  const isSw = settings.language === 'sw';
  
  const [earnings, setEarnings] = useState<string>('');
  const [expenses, setExpenses] = useState<string>('');
  const [saccoBalance, setSaccoBalance] = useState(12500);
  
  const DIVIDEND_RATE = 0.12; // 12% rate as mentioned in the UI

  const remainder = useMemo(() => {
    const e = parseFloat(earnings) || 0;
    const ex = parseFloat(expenses) || 0;
    return e - ex;
  }, [earnings, expenses]);

  const saccoSlice = useMemo(() => Math.max(0, Math.floor(remainder * 0.15)), [remainder]);

  const projectedGain = useMemo(() => {
    return Math.floor(saccoBalance * DIVIDEND_RATE);
  }, [saccoBalance]);

  const handleSaveToSacco = () => {
    if (saccoSlice > 0) {
      setSaccoBalance(prev => prev + saccoSlice);
      setEarnings('');
      setExpenses('');
      alert(isSw ? `Hongera! Umeweka KES ${saccoSlice} kwenye SACCO.` : `Great! You saved KES ${saccoSlice} to your SACCO.`);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900">
            {isSw ? "Hustle ya Leo" : "Today's Hustle"}
          </h2>
          <p className="text-slate-500">
            {isSw ? "Rekodi mapato na matumizi ya leo." : "Track today's cash in and cash out."}
          </p>
        </div>
        {settings.voiceMode && (
          <AudioInstruction 
            text={isSw 
              ? "Hapa unaweza kuweka pesa uliyopata leo na pesa uliyotumia. Tutakuambia kiasi cha kuweka akiba kwenye SACCO yako." 
              : "Here you can enter what you earned today and what you spent. We will suggest how much to save in your SACCO."} 
            language={settings.language} 
          />
        )}
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
          <div className="space-y-4">
            <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest">
              {isSw ? "Pesa Iliyoingia (Cash In)" : "Money Earned (Cash In)"}
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">KES</span>
              <input 
                type="number"
                value={earnings}
                onChange={(e) => setEarnings(e.target.value)}
                placeholder="0"
                className="w-full pl-14 pr-4 py-5 bg-slate-50 border-2 border-transparent focus:border-indigo-600 rounded-2xl text-2xl font-black outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest">
              {isSw ? "Matumizi (Petrol/Stock)" : "Expenses (Petrol/Stock)"}
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">KES</span>
              <input 
                type="number"
                value={expenses}
                onChange={(e) => setExpenses(e.target.value)}
                placeholder="0"
                className="w-full pl-14 pr-4 py-5 bg-slate-50 border-2 border-transparent focus:border-rose-500 rounded-2xl text-2xl font-black outline-none transition-all"
              />
            </div>
          </div>

          <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
            <span className="text-slate-500 font-bold">{isSw ? "Baki" : "Remainder"}:</span>
            <span className={`text-3xl font-black ${remainder >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              KES {remainder.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-indigo-600 p-8 rounded-[2.5rem] text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full"></div>
            <h3 className="text-indigo-200 font-bold uppercase text-xs tracking-widest mb-4">
              {isSw ? "Ushauri wa SACCO" : "SACCO Recommendation"}
            </h3>
            
            {remainder > 0 ? (
              <div className="space-y-6">
                <p className="text-lg leading-tight">
                  {isSw 
                    ? `Leo imekuwa nzuri! Weka KES ${saccoSlice} akiba.` 
                    : `Good day! We suggest saving KES ${saccoSlice} today.`}
                </p>
                <div className="text-4xl font-black">KES {saccoSlice}</div>
                <button 
                  onClick={handleSaveToSacco}
                  className="w-full bg-white text-indigo-600 py-4 rounded-2xl font-black text-lg hover:bg-indigo-50 transition-all shadow-lg"
                >
                  {isSw ? "WEKA AKIBA SASA" : "SAVE TO SACCO NOW"}
                </button>
              </div>
            ) : (
              <p className="text-indigo-100 italic">
                {isSw 
                  ? "Usijali ikiwa leo imekuwa ngumu. Kesho ni siku mpya ya kuvuna!" 
                  : "Don't worry if today was slow. Tomorrow is another day to earn!"}
              </p>
            )}
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden group">
             <div className="flex justify-between items-center mb-4">
                <h3 className="font-black text-slate-800 uppercase tracking-tight">
                   {isSw ? "Akiba Yako" : "Your SACCO Total"}
                </h3>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                   +{(DIVIDEND_RATE * 100)}% {isSw ? "Gawio" : "Dividends"}
                </span>
             </div>
             
             <div className="flex items-end gap-3 mb-6">
                <div className="text-4xl font-black text-slate-900">KES {saccoBalance.toLocaleString()}</div>
                <div className="mb-1 text-emerald-600 font-bold text-sm animate-bounce">
                  +KES {projectedGain.toLocaleString()} <span className="text-[10px] text-slate-400 font-normal">{isSw ? "Inasubiriwa" : "Projected"}</span>
                </div>
             </div>

             <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <span>{isSw ? "Hatua za Malengo" : "Goal Progress"}</span>
                  <span>75%</span>
                </div>
                <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden border border-slate-50">
                   <div className="bg-emerald-500 h-full w-3/4 rounded-full transition-all duration-1000 group-hover:bg-emerald-400 shadow-inner"></div>
                </div>
             </div>

             <div className="mt-6 flex items-start gap-3 p-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                <span className="text-xl">🏆</span>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {isSw 
                    ? `Pamoja na gawio linalotarajiwa la KES ${projectedGain.toLocaleString()}, unakaribia lengo lako la 'Pikipiki Mpya'.` 
                    : `With your projected dividend of KES ${projectedGain.toLocaleString()}, you are closer to your 'New Bike' goal.`}
                </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HustleTracker;
