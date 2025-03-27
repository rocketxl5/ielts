import { Page } from '../../components/Page';
import { Title } from '../../components/Title';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';

export const About = () => {
  const { translate } = useTranslationContext();
  return (
    <Page>
      <Title>{translate('about.title')}</Title>
    </Page>
  );
};
