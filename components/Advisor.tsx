
import React, { useState } from 'react';
import { AccessibilitySettings } from '../types';
import { getKenyanFinancialAdvice } from '../services/geminiService';

const Advisor: React.FC<{ settings: AccessibilitySettings }> = ({ settings }) => {
  const isSw = settings.language === 'sw';
  const [query, setQuery] = useState('');
  const [chat, setChat] = useState<{ role: 'u' | 'a', msg: string }[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    const userQ = query;
    setQuery('');
    setChat(prev => [...prev, { role: 'u', msg: userQ }]);
    setLoading(true);
    
    try {
      // The service already handles the context, but we can nudge it here
      const response = await getKenyanFinancialAdvice(userQ, settings.language);
      setChat(prev => [...prev, { role: 'a', msg: response }]);
    } catch (e) {
      setChat(prev => [...prev, { role: 'a', msg: isSw ? "Samahani, kuna tatizo la kiufundi. Jaribu tena." : "Sorry, there's a technical issue. Try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto flex flex-col h-[70vh] space-y-4">
      <header className="text-center">
        <h2 className="text-2xl font-black text-slate-900">{isSw ? "Mshauri wa Kifedha" : "Financial Advisor"}</h2>
        <p className="text-sm text-slate-500 italic">
          {isSw ? "Uliza kuhusu mikopo, akiba, au jinsi ya kukuza biashara yako." : "Ask about loans, savings, or how to grow your hustle."}
        </p>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white rounded-3xl border border-slate-100 shadow-inner">
        {chat.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-slate-300 text-sm text-center px-12 gap-4">
            <div className="text-6xl">🎙️</div>
            <p>
              {isSw 
                ? "Jaribu kuuliza: 'Ninawezaje kuweka akiba ikiwa kipato changu kinabadilika kila siku?'" 
                : "Try asking: 'How do I save if my income changes every day?'"}
            </p>
          </div>
        )}
        {chat.map((c, i) => (
          <div key={i} className={`flex ${c.role === 'u' ? 'justify-end' : 'justify-start'}`}>
             <div className={`max-w-[85%] px-5 py-3 rounded-2xl shadow-sm ${
               c.role === 'u' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-slate-100 text-slate-800 rounded-bl-none border border-slate-200'
             }`}>
                {c.msg}
             </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-50 border border-slate-200 px-4 py-2 rounded-2xl text-xs text-slate-400 animate-pulse">
              Thinking...
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input 
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={isSw ? "Andika swali lako hapa..." : "Type your question here..."}
          className="flex-1 p-5 bg-white rounded-2xl border-2 border-slate-100 outline-none focus:border-indigo-600 shadow-sm text-lg"
        />
        <button type="submit" className="bg-indigo-600 text-white p-5 rounded-2xl shadow-lg hover:scale-105 transition-transform">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>
        </button>
      </form>
    </div>
  );
};

export default Advisor;
