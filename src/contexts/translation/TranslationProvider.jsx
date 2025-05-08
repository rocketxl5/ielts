import { useState } from 'react';
import { TranslationContext } from './TranslationContext';
import en from '../../languages/en/index';
import zh from '../../languages/zh/index';
// import { getValueByPath } from './utils/getValueByPath';
import { getValueByPath, mergeArrayTranslations } from '@/contexts/translation/utils';
import { isObject, mergeObjects } from '@/assets/utils';
// import { mergeObjects } from '../../assets/utils/mergeObjects';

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

  // Translate the props
  // based on the selected language
  const translate = (path) => {
    const langSection = getValueByPath(translations[language], path);
    const appDataSection = getValueByPath(appData, path);

    // Case 1: Neither translation nor data exists → warn and fallback
    if (!langSection && !appDataSection) {
      console.warn(`Translation and data missing for path: ${path}`);
      return `${path} (Translation missing)`;
    }

    // Case 2: appDataSection is an array → merge array with langSection
    if (Array.isArray(appDataSection)) {
      const langData = langSection || {}; // usually an object

      return mergeArrayTranslations(langData, appDataSection, path);
    }

    // Case 3: both are objects → merge objects (shallow)
    if (isObject(langSection) && isObject(appDataSection)) {
      return mergeObjects(langSection, appDataSection);
    }

    // Case 4: primitives or only one side present → prioritize langSection
    return langSection ?? appDataSection;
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
