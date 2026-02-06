
import React from 'react';
import { AccessibilitySettings } from '../types';

const Home: React.FC<{ onStart: () => void, settings: AccessibilitySettings }> = ({ onStart, settings }) => {
  const isSw = settings.language === 'sw';
  
  return (
    <div className="space-y-12 py-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <section className="text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">
          {isSw ? "Fedha Inayofanya Kazi Jinsi Unavyovuna." : "Finance That Works How You Earn."}
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          {isSw 
            ? "Finclude husaidia vijana na wafanyabiashara vijijini kuelewa mikopo, kuepuka madeni, na kujenga mustakabali wa kifedha bila woga."
            : "Finclude helps youth and rural traders understand loans, avoid debt traps, and build a financial future without fear."}
        </p>
        <button 
          onClick={onStart}
          className="bg-indigo-600 text-white px-10 py-4 rounded-full text-xl font-bold shadow-xl shadow-indigo-100 hover:scale-105 transition-all"
        >
          {isSw ? "Anza Safari Yako" : "Start Your Journey"}
        </button>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="text-3xl mb-4">👤</div>
          <h3 className="font-bold text-lg mb-2">Kevin (22)</h3>
          <p className="text-sm text-slate-500 leading-relaxed italic">"I use M-Pesa every day for my biz, but I'm afraid of getting blacklisted by loan apps."</p>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="text-3xl mb-4">👩‍🌾</div>
          <h3 className="font-bold text-lg mb-2">Mama Asha (41)</h3>
          <p className="text-sm text-slate-500 leading-relaxed italic">"I share a phone with my kids. I need to understand my SACCO balance simply."</p>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="text-3xl mb-4">👨‍💼</div>
          <h3 className="font-bold text-lg mb-2">SACCO Officer</h3>
          <p className="text-sm text-slate-500 leading-relaxed italic">"We want fewer defaults. We need our members to be financially literate."</p>
        </div>
      </section>

      <section className="bg-slate-900 text-white p-12 rounded-[2rem] space-y-8">
        <h2 className="text-3xl font-bold text-center">
          {isSw ? "Kwa nini Finclude?" : "Why Finclude?"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-2">
            <h4 className="font-bold text-indigo-400">1. {isSw ? "Lugha Rahisi" : "Simple Language"}</h4>
            <p className="text-slate-400 text-sm">We explain money like a friend, not a banker. Available in Swahili and English.</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-indigo-400">2. {isSw ? "Usalama Kwanza" : "Safety First"}</h4>
            <p className="text-slate-400 text-sm">We help you spot predatory apps and scams before they take your money.</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-indigo-400">3. {isSw ? "Inapatikana kwa Wote" : "Truly Accessible"}</h4>
            <p className="text-slate-400 text-sm">Optimized for low-data usage and shared mobile devices.</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-indigo-400">4. {isSw ? "Haki ya Kujua" : "Right to Know"}</h4>
            <p className="text-slate-400 text-sm">See the real cost of a loan—including late fees—before you borrow.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
