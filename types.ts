
export type Language = 'en' | 'sw';
export type ReadingComfort = 'standard' | 'large' | 'simple';

export interface AccessibilitySettings {
  language: Language;
  fontSize: 'normal' | 'large' | 'extra-large';
  highContrast: boolean;
  voiceMode: boolean;
  simpleMode: boolean;
}

export interface Expense {
  id: string;
  category: string;
  amount: number;
  date: string;
}

export interface Debt {
  id: string;
  name: string;
  balance: number;
  interestRate: number;
}

export interface FinancialProfile {
  monthlyIncome: number;
  currentSavings: number;
  savingsGoal: number;
  expenses: Expense[];
  debts: Debt[];
}

export enum AppTab {
  HOME = 'home',
  ONBOARDING = 'onboarding',
  LOAN_SIMULATOR = 'loan_simulator',
  SAFETY = 'safety',
  B2B_DASHBOARD = 'b2b_dashboard',
  ADVISOR = 'advisor',
  HUSTLE_TRACKER = 'hustle_tracker', // New Tab for Daily Earners
  DASHBOARD = 'dashboard',
  DATA_ENTRY = 'data_entry',
  SIMULATOR = 'simulator'
}
