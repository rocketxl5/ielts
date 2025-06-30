import { useState } from 'react';
import { TranslationContext } from './TranslationContext';
import en from '../../languages/en/index';
import zh from '../../languages/zh/index';
import { getValueByPath, mergeTranslations } from './utils';

import { appData } from '../../data/index';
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

  const translate = (path) => {
    const lang = getValueByPath(translations[language], path);
    const data = getValueByPath(appData, path);

    if (data === undefined) {
      console.warn(`⚠️ Data missing for path: '${path}'`);
    }

    if (lang === undefined) {
      console.warn(`⚠️ Language missing for path: '${path}'`);
    }

    if (data === undefined && lang === undefined) {
      return `${path} (Missing in both data and lang)`;
    }

    return mergeTranslations(lang, data);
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
