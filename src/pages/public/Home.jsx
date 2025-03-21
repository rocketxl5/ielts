import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';

export const Home = () => {
  const { translate, changeLanguage } = useTranslationContext();

  // console.log(language);
  // console.log(translate('home'));
  return (
    <div>
      <h1>{translate('about.title')}</h1>

      <button onClick={() => changeLanguage('en')}>English</button>
      <button onClick={() => changeLanguage('zh')}>Chinese</button>
    </div>
  );
};
