import { useState, useEffect } from 'react';
import { Button } from '../Button';
import { useTranslationContext } from '../../../contexts/translation/useTranslationContext';
import styles from './TranslationBtn.module.css';

export const TranslationBtn = () => {
  const { language, changeLanguage } = useTranslationContext();
  const [translation, setTranslation] = useState();

  useEffect(() => {
    setTranslation(language === 'en' ? 'ZH' : 'EN');
  }, [language]);

  return (
    <Button
      className={styles.translationBtn}
      name="translation"
      handleClick={() => changeLanguage(translation.toLowerCase())}
    >
      {translation}
    </Button>
  );
};
