import { useState } from 'react';
import { TranslationContext } from './TranslationContext';
import en from '../../languages/en/index';
import zh from '../../languages/zh/index';
// import { getValueByPath } from '../../assets/utils/getValueByPath';
import { getValueByPath } from '../../assets/utils/getValueByPath';
import { mergeArrays } from '../../assets/utils/mergeArrays';
import { getFirstKey } from '../../assets/utils/getFirstKey';
import {appData} from '../../data/index';
export const TranslationProvider = ({ children }) => {
  const LANG_PROPS = {
    fallback: 'en',
    languages: ['en', 'zh'],
    translations: {
      en: en,
      zh: zh,
    },
  };
console.log(appData);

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
    const lang = getValueByPath(translations[language], path);
    const data = getValueByPath(appData, path);

    if (lang && data) {
     return mergeArrays(lang, data, getFirstKey(path));
    }

    return lang ?? data ?? null;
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
