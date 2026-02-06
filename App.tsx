
import React, { useState, useMemo, useEffect } from 'react';
import { AppTab, AccessibilitySettings } from './types';
import Home from './components/Home';
import Onboarding from './components/Onboarding';
import LoanSimulator from './components/LoanSimulator';
import Safety from './components/Safety';
import B2BDashboard from './components/B2BDashboard';
import Advisor from './components/Advisor';
import Navbar from './components/Navbar';
import HustleTracker from './components/HustleTracker';

// Import custom styles
import './index.css';
import './app.css';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  const [settings, setSettings] = useState<AccessibilitySettings>({
    language: 'en',
    fontSize: 'normal',
    highContrast: false,
    voiceMode: true,
    simpleMode: false
  });

  // Apply high contrast classes to the root element
  useEffect(() => {
    if (settings.highContrast) {
      document.documentElement.classList.add('high-contrast-mode');
    } else {
      document.documentElement.classList.remove('high-contrast-mode');
    }
  }, [settings.highContrast]);

  const accessibilityClasses = useMemo(() => {
    let classes = "";
    if (settings.fontSize === 'large') classes += " text-lg ";
    if (settings.fontSize === 'extra-large') classes += " text-xl ";
    return classes;
  }, [settings.fontSize]);

  const renderContent = () => {
    return (
      <div className="animate-slide-up">
        {(() => {
          switch (activeTab) {
            case AppTab.HOME: 
              return <Home onStart={() => setActiveTab(AppTab.ONBOARDING)} settings={settings} />;
            case AppTab.ONBOARDING: 
              return <Onboarding settings={settings} setSettings={setSettings} onComplete={() => setActiveTab(AppTab.HUSTLE_TRACKER)} />;
            case AppTab.HUSTLE_TRACKER: 
              return <HustleTracker settings={settings} />;
            case AppTab.LOAN_SIMULATOR: 
              return <LoanSimulator settings={settings} />;
            case AppTab.SAFETY: 
              return <Safety settings={settings} />;
            case AppTab.B2B_DASHBOARD: 
              return <B2BDashboard />;
            case AppTab.ADVISOR: 
              return <Advisor settings={settings} />;
            default: 
              return <Home onStart={() => setActiveTab(AppTab.ONBOARDING)} settings={settings} />;
          }
        })()}
      </div>
    );
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${accessibilityClasses}`}>
      {/* Dynamic Navbar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} settings={settings} />
      
      {/* Progress / Stage Indicator (Optional visual element) */}
      {activeTab !== AppTab.HOME && activeTab !== AppTab.ONBOARDING && (
        <div className="max-w-4xl mx-auto w-full px-6 pt-6">
          <div className="flex gap-2 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className={`h-full transition-all duration-1000 bg-indigo-600 ${
              activeTab === AppTab.HUSTLE_TRACKER ? 'w-1/4' : 
              activeTab === AppTab.LOAN_SIMULATOR ? 'w-2/4' : 
              activeTab === AppTab.SAFETY ? 'w-3/4' : 'w-full'
            }`} />
          </div>
        </div>
      )}

      {/* Main Stage */}
      <main className="flex-grow max-w-5xl mx-auto w-full px-4 md:px-8 py-10 pb-32">
        {renderContent()}
      </main>
      
      {/* Mobile-First Action Center */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-6 flex flex-col items-center pointer-events-none">
        <div className="flex items-center gap-3 w-full max-w-sm pointer-events-auto">
          <button 
            onClick={() => setActiveTab(AppTab.HUSTLE_TRACKER)}
            className={`flex-grow h-16 rounded-2xl flex items-center justify-center gap-3 font-black text-lg shadow-2xl transition-all active:scale-95 ${
              activeTab === AppTab.HUSTLE_TRACKER 
                ? 'bg-slate-900 text-white' 
                : 'bg-indigo-600 text-white'
            }`}
          >
            <span className="text-2xl">💰</span>
            {settings.language === 'sw' ? 'Hustle Yangu' : 'My Hustle'}
          </button>
          
          <button 
            onClick={() => setActiveTab(AppTab.ADVISOR)}
            className="w-16 h-16 rounded-2xl bg-white border-2 border-slate-100 flex items-center justify-center shadow-xl active:scale-95 transition-all"
            aria-label="AI Advisor"
          >
            <span className="text-2xl">🎙️</span>
          </button>
        </div>
      </div>

      {/* Desktop Footer Context */}
      <footer className="hidden md:block py-10 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-8 flex justify-between items-center opacity-50 text-xs font-bold uppercase tracking-widest">
          <div>&copy; 2025 FINCLUDE • Hustle Edition</div>
          <div className="flex gap-6">
            <button onClick={() => setActiveTab(AppTab.SAFETY)} className="hover:text-indigo-600 transition-colors">Privacy</button>
            <button onClick={() => setActiveTab(AppTab.ADVISOR)} className="hover:text-indigo-600 transition-colors">Help</button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
