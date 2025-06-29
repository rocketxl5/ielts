import { useState, useEffect } from 'react';
import { useTranslationContext } from '@contexts';

export const TranslationBtn = () => {
  const { language, changeLanguage } = useTranslationContext();
  const [translation, setTranslation] = useState();

  useEffect(() => {
    setTranslation(language === 'en' ? 'ZH' : 'EN');
  }, [language]);

  return (
    <button
      className="text-sm font-semibold border-2 border-slate-100 rounded-sm py-[6px] min-w-[30px] text-center text-slate-100 leading-none"
      name="translation"
      type="button"
      onClick={() => changeLanguage(translation.toLowerCase())}
      aria-label={`Switch to ${translation} language`}
    >
      {translation}
    </button>
  );
};
