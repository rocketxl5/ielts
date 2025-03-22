import { Button } from '../Button';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';

export const TranslationBtn = () => {
  const { language, changeLanguage } = useTranslationContext();

  return (
    <Button
      style="translation"
      name="translation"
      title="Translation"
      onClick={() => changeLanguage('en')}
    >
      {language === 'en' ? 'EN' : 'ZH'}
    </Button>
  );
};
