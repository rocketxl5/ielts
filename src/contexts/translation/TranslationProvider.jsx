import { useState } from 'react';
import { TranslationContext } from './TranslationContext';
import en from '../../languages/en/index';
import zh from '../../languages/zh/index';

export const TranslationProvider = ({ children }) => {
  const LANG_PROPS = {
    fallback: 'en',
    languages: ['en', 'zh'],
    translations: {
      en: en,
      zh: zh,
    },
  };

  const { fallback, languages, translations } = LANG_PROPS;

  const [language, setLanguage] = useState(() => {
    // Check if the language is supported
    // else, return the fallback language
    return languages.includes(navigator.language.split('-')[0])
      ? navigator.language.split('-')[0]
      : fallback;
  });

  // Change the language
  // based on the selected language
  const changeLanguage = (language) => {
    setLanguage(language);
  };

  // Translate the properties
  // based on the selected language
  const translate = (properties) => {
    return properties.split('.').reduce((acc, prop) => {
      if (acc === undefined || acc === null) return undefined;
      if (Array.isArray(acc)) return acc[parseInt(prop, 10)];
      return acc[prop];
    }, translations[language]);
  };

  return (
    <TranslationContext.Provider
      value={{
        changeLanguage,
        language,
        translate,
      }}
    >
      {children}
    </TranslationContext.Provider>
  );
};
