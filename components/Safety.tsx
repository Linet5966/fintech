
import React from 'react';
import { AccessibilitySettings } from '../types';

const Safety: React.FC<{ settings: AccessibilitySettings }> = ({ settings }) => {
  const isSw = settings.language === 'sw';
  
  const tips = [
    { 
      title: isSw ? "Siri ya PIN" : "PIN Secret", 
      desc: isSw ? "Usishiriki kamwe PIN yako ya M-Pesa na mtu yeyote, hata kama anadai anatoka Safaricom." : "Never share your M-Pesa PIN with anyone, even if they claim to be from Safaricom.",
      icon: "🔒"
    },
    { 
      title: isSw ? "Kagua Gharama" : "Check Costs", 
      desc: isSw ? "Mikopo mingine ina gharama zilizofichwa. Tumia kielelezo chetu kwanza." : "Some loans have hidden costs. Use our simulator first.",
      icon: "🕵️"
    },
    { 
      title: isSw ? "CRB Ni Nini?" : "What is CRB?", 
      desc: isSw ? "Ukichelewa kulipa, jina lako linawekwa kwenye orodha nyeusi, na hutaweza kupata mikopo mingine." : "If you pay late, your name goes on a blacklist, and you won't get other loans.",
      icon: "📜"
    }
  ];

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-black text-slate-900">{isSw ? "Kaa Salama" : "Stay Safe"}</h2>
        <p className="text-slate-500">{isSw ? "Linda pesa zako kutokana na matapeli." : "Protect your money from scammers."}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tips.map((tip, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex gap-6 items-start">
            <div className="text-4xl">{tip.icon}</div>
            <div className="space-y-2">
              <h3 className="font-bold text-lg text-slate-800">{tip.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{tip.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-amber-50 p-8 rounded-[2rem] border border-amber-100">
        <h3 className="text-amber-800 font-bold mb-4">Scam Alert of the Month</h3>
        <p className="text-amber-700 text-sm italic">
          Watch out for WhatsApp messages offering "Free Government Grants" if you pay a processing fee. 
          Real grants NEVER ask for money upfront.
        </p>
      </div>
    </div>
  );
};

export default Safety;
