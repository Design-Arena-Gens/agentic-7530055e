'use client';

import React, { createContext, useContext, useState } from 'react';

type Language = 'en' | 'hi';

interface Translations {
  [key: string]: {
    en: string;
    hi: string;
  };
}

const translations: Translations = {
  welcome: { en: 'Welcome', hi: 'स्वागत है' },
  login: { en: 'Login', hi: 'लॉग इन करें' },
  signup: { en: 'Sign Up', hi: 'साइन अप करें' },
  dashboard: { en: 'Dashboard', hi: 'डैशबोर्ड' },
  training: { en: 'Training', hi: 'प्रशिक्षण' },
  progress: { en: 'Progress', hi: 'प्रगति' },
  settings: { en: 'Settings', hi: 'सेटिंग्स' },
  startTraining: { en: 'Start Training', hi: 'प्रशिक्षण शुरू करें' },
  yourStreak: { en: 'Your Streak', hi: 'आपकी लकीर' },
  memoryScore: { en: 'Memory Score', hi: 'मेमोरी स्कोर' },
  dailyGoal: { en: 'Daily Goal', hi: 'दैनिक लक्ष्य' },
  premium: { en: 'Go Premium', hi: 'प्रीमियम लें' },
  logout: { en: 'Logout', hi: 'लॉग आउट' }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
