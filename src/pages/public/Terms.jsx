import { Page } from '../../components/Page';
import { Title } from '../../components/Title';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';

export const Terms = () => {
  const { translate } = useTranslationContext();
  return (
    <Page>
      <Title>{translate('terms.title')}</Title>
    </Page>
  );
};