import React, { createContext, useContext, useState, ReactNode } from 'react';
import translations from '../locales/translations'; // 
type Language = 'en' | 'fr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

// 1. Créer le contexte
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// 2. Provider
export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('fr');

  const t = (key: string): string => {
    const langTranslations = translations[language] || {};
    const value = langTranslations[key as keyof typeof langTranslations];
    return typeof value === 'string' ? value : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// 3. Hook personnalisé
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
