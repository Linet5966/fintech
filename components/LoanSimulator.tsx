
import React, { useState, useEffect } from 'react';
import { AccessibilitySettings } from '../types';
import { getLoanSimulationAnalysis } from '../services/geminiService';
import AudioInstruction from './AudioInstruction';

const LoanSimulator: React.FC<{ settings: AccessibilitySettings }> = ({ settings }) => {
  const isSw = settings.language === 'sw';
  const [amount, setAmount] = useState(5000);
  const [weeks, setWeeks] = useState(4);
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handler = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await getLoanSimulationAnalysis(amount, weeks, settings.language);
        setAnalysis(data);
      } catch (e) { console.error(e); }
      setLoading(false);
    }, 800);
    return () => clearTimeout(handler);
  }, [amount, weeks, settings.language]);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900">
            {isSw ? "Kielelezo cha Mkopo" : "Loan Calculator"}
          </h2>
          <p className="text-slate-500">
            {isSw ? "Angalia gharama halisi kabla ya kukopa." : "Check the cost before you borrow."}
          </p>
        </div>
        {settings.voiceMode && (
          <AudioInstruction 
            text={isSw ? `Mkopo wa shilingi ${amount} kwa muda wa wiki ${weeks}. Angalia matokeo chini kulingana na rangi na uone kiasi gani ni ziada ya mkopo.` : `A loan of ${amount} shillings for ${weeks} weeks. Check the result below based on the color and see how much extra you are paying.`} 
            language={settings.language} 
          />
        )}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-12">
          {/* Amount Selection */}
          <div className="space-y-6">
            <div className="flex justify-between items-center">
               <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">💰 {isSw ? "Pesa Unazotaka" : "Money You Want"}</label>
               <span className="text-2xl font-black text-indigo-600">KES {amount.toLocaleString()}</span>
            </div>
            <input 
              type="range" min="500" max="20000" step="500"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full h-6 bg-slate-100 rounded-full appearance-none cursor-pointer accent-indigo-600 transition-all"
            />
            <div className="flex justify-between text-xs font-bold text-slate-400">
              <span>500</span>
              <span>20,000</span>
            </div>
          </div>

          {/* Duration Selection */}
          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">📅 {isSw ? "Muda wa Kulipa" : "How Many Weeks?"}</label>
            <div className="grid grid-cols-4 gap-2">
              {[2, 4, 8, 12].map(w => (
                <button 
                  key={w}
                  onClick={() => setWeeks(w)}
                  className={`py-4 rounded-2xl border-2 font-black transition-all flex flex-col items-center justify-center ${weeks === w ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-100 bg-slate-50 text-slate-400'}`}
                >
                  <span className="text-xl">{w}</span>
                  <span className="text-[10px] uppercase tracking-tighter">{isSw ? "Wiki" : "Weeks"}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {loading ? (
             <div className="bg-slate-100 animate-pulse h-80 rounded-3xl flex flex-col items-center justify-center gap-4">
                <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                <p className="font-bold text-slate-400">{isSw ? "Tunapiga hesabu..." : "Calculating..."}</p>
             </div>
          ) : analysis ? (
            <div className="animate-in fade-in zoom-in-95 duration-500 space-y-6">
              {/* Traffic Light Result */}
              <div className={`p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden transition-all duration-500 ${
                analysis.safetyColor === 'green' ? 'bg-emerald-600' :
                analysis.safetyColor === 'yellow' ? 'bg-amber-500' : 'bg-rose-600'
              }`}>
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full"></div>
                
                <div className="flex items-center gap-4 mb-4">
                   <span className="text-4xl">
                     {analysis.safetyColor === 'green' ? '✅' : analysis.safetyColor === 'yellow' ? '⚠️' : '🚨'}
                   </span>
                   <h3 className="text-2xl font-black uppercase tracking-tight">
                     {analysis.safetyColor === 'green' ? (isSw ? 'SALAMA' : 'SAFE') : 
                      analysis.safetyColor === 'yellow' ? (isSw ? 'ANGALIA' : 'CAUTION') : 
                      (isSw ? 'HATARI' : 'RISK')}
                   </h3>
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-bold text-white/80 uppercase">{isSw ? "Utalipa Jumla" : "Total to Pay Back"}</p>
                  <p className="text-4xl font-black">KES {analysis.totalRepayment.toLocaleString()}</p>
                </div>

                <div className="mt-6 pt-6 border-t border-white/20">
                  <p className="text-lg font-medium leading-tight italic">"{analysis.analysis}"</p>
                </div>
              </div>

              {/* Repayment Breakdown Infographic */}
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
                <h4 className="font-black text-slate-800 uppercase tracking-tight flex items-center gap-2">
                  📊 {isSw ? "Mchanganuo wa Pesa" : "Money Breakdown"}
                </h4>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2">
                    <span className="text-indigo-600">{isSw ? "Mkopo" : "Borrowed"}</span>
                    <span className="text-rose-500">{isSw ? "Ziada" : "Extra"}</span>
                  </div>
                  
                  {/* Visual Progress Bar Breakdown */}
                  <div className="w-full h-12 bg-slate-100 rounded-2xl flex overflow-hidden border-4 border-slate-50 shadow-inner">
                    <div 
                      className="bg-indigo-600 h-full flex items-center justify-center text-white text-[10px] font-black transition-all duration-1000"
                      style={{ width: `${(analysis.principal / analysis.totalRepayment) * 100}%` }}
                    >
                      {Math.round((analysis.principal / analysis.totalRepayment) * 100)}%
                    </div>
                    <div 
                      className="bg-rose-500 h-full flex items-center justify-center text-white text-[10px] font-black transition-all duration-1000"
                      style={{ width: `${(analysis.interestAndFees / analysis.totalRepayment) * 100}%` }}
                    >
                      {Math.round((analysis.interestAndFees / analysis.totalRepayment) * 100)}%
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100">
                      <p className="text-[10px] font-bold text-indigo-400 uppercase">{isSw ? "Pesa Uliyopokea" : "Money You Took"}</p>
                      <p className="text-lg font-black text-indigo-700">KES {analysis.principal.toLocaleString()}</p>
                    </div>
                    <div className="bg-rose-50 p-4 rounded-2xl border border-rose-100">
                      <p className="text-[10px] font-bold text-rose-400 uppercase">{isSw ? "Faida na Tozo" : "Interest & Fees"}</p>
                      <p className="text-lg font-black text-rose-700">KES {analysis.interestAndFees.toLocaleString()}</p>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-400 text-center italic">
                  {isSw ? "Ziada ni pesa unayolipa juu ya ile uliyochukua." : "The 'Extra' is money you pay on top of what you borrowed."}
                </p>
              </div>

              {/* Simplified Icons for Risks */}
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                  🛡️ {isSw ? "Unachopaswa Kujua" : "What you must know"}
                </h4>
                <div className="space-y-3">
                  {analysis.warnings.map((w: string, i: number) => (
                    <div key={i} className="flex gap-3 items-start p-3 bg-slate-50 rounded-xl transition-all hover:bg-slate-100">
                      <span className="text-xl">⚠️</span>
                      <p className="text-sm font-medium text-slate-700 leading-snug">{w}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-slate-300 font-bold italic border-2 border-dashed border-slate-200 rounded-3xl text-center px-6">
               {isSw ? "Chagua kiasi kuanza mchanganuo..." : "Select amount to start analysis..."}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoanSimulator;
