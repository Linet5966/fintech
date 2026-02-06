
import React from 'react';
import { AppTab, AccessibilitySettings } from '../types';

interface NavbarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  settings: AccessibilitySettings;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, settings }) => {
  const isSw = settings.language === 'sw';
  
  const menu = [
    { id: AppTab.HOME, en: 'Home', sw: 'Nyumbani' },
    { id: AppTab.HUSTLE_TRACKER, en: 'Hustle', sw: 'Hustle' },
    { id: AppTab.LOAN_SIMULATOR, en: 'Simulator', sw: 'Kielelezo' },
    { id: AppTab.SAFETY, en: 'Safety', sw: 'Usalama' },
    { id: AppTab.ADVISOR, en: 'Advisor', sw: 'Mshauri' },
  ];

  return (
    <nav className={`sticky top-0 z-50 border-b ${settings.highContrast ? 'bg-black border-white' : 'bg-white border-slate-200'} shadow-sm`}>
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab(AppTab.HOME)}>
          <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white font-bold">F</div>
          <span className="font-black text-xl tracking-tight">FINCLUDE</span>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          {menu.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`text-sm font-bold transition-colors ${activeTab === item.id ? 'text-indigo-600 underline decoration-2 underline-offset-4' : 'text-slate-500 hover:text-slate-900'}`}
            >
              {isSw ? item.sw : item.en}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest bg-emerald-100 px-2 py-1 rounded text-emerald-700">
            Hustle Edition
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
