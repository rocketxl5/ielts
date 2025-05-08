import { useState, useEffect } from 'react';
import { Button } from '@components';
import { useTranslationContext } from '../../../contexts/translation/useTranslationContext';

export const TranslationBtn = () => {
  const { language, changeLanguage } = useTranslationContext();
  const [translation, setTranslation] = useState();

  useEffect(() => {
    setTranslation(language === 'en' ? 'ZH' : 'EN');
  }, [language]);

  return (
    <Button.Base
      className="text-sm font-semibold border-2 border-slate-100 rounded-sm py-[6px] min-w-[30px] text-center text-slate-100 leading-none"
      name="translation"
      handleClick={() => changeLanguage(translation.toLowerCase())}
    >
      {translation}
    </Button.Base>
  );
};
