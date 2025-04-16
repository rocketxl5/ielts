import { useState } from 'react';
import { TranslationContext } from './TranslationContext';
import en from '../../languages/en/index';
import zh from '../../languages/zh/index';
import { getValueByPath } from '../../assets/utils/getValueByPath';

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

  // Translate the props
  // based on the selected language
  const translate = (path) => {
    return getValueByPath(translations[language], path);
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
