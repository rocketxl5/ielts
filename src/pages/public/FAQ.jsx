import { Page } from '../../components/Page';
import { Title } from '../../components/Title';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';

export const FAQ = () => {
  const { translate } = useTranslationContext();
  return (
    <Page>
      <Title>{translate('faq.title')}</Title>
    </Page>
  );
};