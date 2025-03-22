import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';

export const Home = () => {
  const { translate } = useTranslationContext();

  return (
    <div>
      <h1>{translate('home.title')}</h1>
    </div>
  );
};
