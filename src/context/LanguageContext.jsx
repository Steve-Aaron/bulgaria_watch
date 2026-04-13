import React, { createContext, useState, useContext, useEffect } from 'react';
import { dictionaries } from './dictionaries';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    // Check localStorage for saved language, default to 'bg'
    return localStorage.getItem('bulgaria_watch_lang') || 'bg';
  });

  useEffect(() => {
    localStorage.setItem('bulgaria_watch_lang', language);
  }, [language]);

  // Helper function to resolve nested keys
  const t = (key) => {
    if (!key) return '';
    const keys = key.split('.');
    let current = dictionaries[language];
    
    for (const k of keys) {
      if (!current || current[k] === undefined) {
        console.warn(`Translation key not found: ${key}`);
        return key;
      }
      current = current[k];
    }
    return current;
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'bg' ? 'en' : 'bg'));
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
