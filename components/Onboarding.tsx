
import React from 'react';
import { AccessibilitySettings } from '../types';
import AudioInstruction from './AudioInstruction';

interface OnboardingProps {
  settings: AccessibilitySettings;
  setSettings: (s: AccessibilitySettings) => void;
  onComplete: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ settings, setSettings, onComplete }) => {
  const isSw = settings.language === 'sw';

  const handleLanguageChange = (lang: 'en' | 'sw') => {
    setSettings({ ...settings, language: lang });
  };

  return (
    <div className="max-w-xl mx-auto space-y-10 py-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <header className="text-center space-y-4">
        <div className="inline-flex items-center justify-center p-3 bg-indigo-50 rounded-full mb-2">
          <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 11.37 9.188 16.524 5.5 20" />
            </svg>
          </div>
        </div>
        
        <div className="flex justify-center items-center gap-4">
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">
            {isSw ? "Jiunge na Finclude" : "Join Finclude"}
          </h2>
          <AudioInstruction 
            text={isSw ? "Karibu Finclude. Tafadhali chagua lugha yako hapa chini kisha ubonyeze anza." : "Welcome to Finclude. Please choose your language below and then press start."} 
            language={settings.language} 
          />
        </div>
        <p className="text-slate-500 font-medium">
          {isSw ? "Chagua jinsi ungependa kutumia programu" : "Customize how you want to use the app"}
        </p>
      </header>

      <div className="space-y-8 bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
        {/* Language Selection Step */}
        <section className="space-y-4">
          <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
            1. {isSw ? "Chagua Lugha" : "Choose Language"}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" role="radiogroup">
            <button 
              onClick={() => handleLanguageChange('en')}
              aria-pressed={settings.language === 'en'}
              className={`relative p-6 rounded-3xl border-4 flex flex-col items-center gap-3 transition-all duration-300 group ${
                settings.language === 'en' 
                ? 'border-indigo-600 bg-indigo-50 shadow-md ring-4 ring-indigo-100' 
                : 'border-slate-50 bg-slate-50 hover:border-slate-200 text-slate-500'
              }`}
            >
              <span className="text-4xl group-hover:scale-110 transition-transform">🇬🇧</span>
              <span className={`text-xl font-black ${settings.language === 'en' ? 'text-indigo-900' : ''}`}>English</span>
              {settings.language === 'en' && (
                <div className="absolute top-3 right-3 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white animate-in zoom-in">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>

            <button 
              onClick={() => handleLanguageChange('sw')}
              aria-pressed={settings.language === 'sw'}
              className={`relative p-6 rounded-3xl border-4 flex flex-col items-center gap-3 transition-all duration-300 group ${
                settings.language === 'sw' 
                ? 'border-indigo-600 bg-indigo-50 shadow-md ring-4 ring-indigo-100' 
                : 'border-slate-50 bg-slate-50 hover:border-slate-200 text-slate-500'
              }`}
            >
              <span className="text-4xl group-hover:scale-110 transition-transform">🇰🇪</span>
              <span className={`text-xl font-black ${settings.language === 'sw' ? 'text-indigo-900' : ''}`}>Kiswahili</span>
              {settings.language === 'sw' && (
                <div className="absolute top-3 right-3 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white animate-in zoom-in">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>
          </div>
        </section>

        {/* Accessibility Toggles */}
        <section className="space-y-4 pt-4 border-t border-slate-50">
          <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
            2. {isSw ? "Usaidizi wa Ziada" : "Extra Assistance"}
          </label>
          <div className="space-y-3">
            <button 
              onClick={() => setSettings({...settings, voiceMode: !settings.voiceMode})}
              className={`w-full p-5 rounded-2xl border-2 flex items-center justify-between transition-all ${
                settings.voiceMode ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-100 bg-white'
              }`}
            >
              <div className="flex items-center gap-4 text-left">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${settings.voiceMode ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                  🔊
                </div>
                <div>
                  <p className="font-black text-slate-800">{isSw ? "Maelezo ya Sauti" : "Voice Guide"}</p>
                  <p className="text-xs text-slate-500 font-bold">{isSw ? "Soma maelekezo kwa sauti" : "Read instructions out loud"}</p>
                </div>
              </div>
              <div className={`w-12 h-7 rounded-full relative transition-all duration-300 ${settings.voiceMode ? 'bg-indigo-600' : 'bg-slate-300'}`}>
                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300 ${settings.voiceMode ? 'left-6' : 'left-1'}`}></div>
              </div>
            </button>

            <button 
              onClick={() => setSettings({...settings, simpleMode: !settings.simpleMode})}
              className={`w-full p-5 rounded-2xl border-2 flex items-center justify-between transition-all ${
                settings.simpleMode ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-100 bg-white'
              }`}
            >
              <div className="flex items-center gap-4 text-left">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${settings.simpleMode ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                  👁️
                </div>
                <div>
                  <p className="font-black text-slate-800">{isSw ? "Usaidizi wa Picha" : "Visual Support"}</p>
                  <p className="text-xs text-slate-500 font-bold">{isSw ? "Picha nyingi, maneno machache" : "More icons, less text"}</p>
                </div>
              </div>
              <div className={`w-12 h-7 rounded-full relative transition-all duration-300 ${settings.simpleMode ? 'bg-indigo-600' : 'bg-slate-300'}`}>
                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300 ${settings.simpleMode ? 'left-6' : 'left-1'}`}></div>
              </div>
            </button>
          </div>
        </section>

        <button 
          onClick={onComplete}
          className="group w-full bg-slate-900 text-white py-6 rounded-[1.5rem] font-black text-2xl hover:bg-black transition-all shadow-2xl shadow-indigo-200 relative overflow-hidden active:scale-95"
        >
          <span className="relative z-10 flex items-center justify-center gap-3">
            {isSw ? 'ANZA SASA' : 'START NOW'}
            <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-indigo-400 opacity-0 group-hover:opacity-10 transition-opacity"></div>
        </button>
      </div>
      
      <p className="text-center text-xs font-black text-slate-300 uppercase tracking-widest">
        Finclude • Version 1.0 Hustle Edition
      </p>
    </div>
  );
};

export default Onboarding;
