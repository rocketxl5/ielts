import { Page } from '../../components/Page';
import { Title } from '../../components/Title';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';

export const Home = () => {
  const { translate } = useTranslationContext();
  return (
    <Page>
      <Title>{translate('home.title')}</Title>
    </Page>
  );
};
