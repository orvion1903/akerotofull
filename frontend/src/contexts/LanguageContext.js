import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    // Check localStorage for saved language preference
    const savedLanguage = localStorage.getItem('aker-otomotiv-language');
    return savedLanguage || 'tr';
  });

  useEffect(() => {
    // Save language preference to localStorage
    localStorage.setItem('aker-otomotiv-language', language);
    
    // Apply language to document
    document.documentElement.setAttribute('lang', language);
    
    // Update document title based on language
    const titles = {
      tr: 'AKER OTOMOTİV - Profesyonel Otomotiv Hizmetleri',
      en: 'AKER OTOMOTİV - Professional Automotive Services'
    };
    document.title = titles[language];
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prevLanguage => prevLanguage === 'tr' ? 'en' : 'tr');
  };

  const value = {
    language,
    setLanguage,
    toggleLanguage
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};