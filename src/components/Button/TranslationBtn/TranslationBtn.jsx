import { Button } from '../Button';
import { useTranslationContext } from '../../../contexts/hooks/useTranslationContext';
import styles from './TranslationBtn.module.css';

export const TranslationBtn = () => {
  const { language, changeLanguage } = useTranslationContext();

  return (
    <Button
      className = {styles.translationBtn}
      name="translation"
      handleClick={() => changeLanguage(language === 'en' ? 'zh' : 'en')}
    >
      {language.toUpperCase()}
    </Button>
  );
};
