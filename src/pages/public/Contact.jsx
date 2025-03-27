import { Page } from '../../components/Page';
import { Title } from '../../components/Title';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';

export const Contact = () => {
  const { translate } = useTranslationContext();
  return (
    <Page>
      <Title>{translate('contact.title')}</Title>
    </Page>
  );
};
