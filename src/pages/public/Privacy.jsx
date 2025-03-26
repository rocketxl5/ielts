import { Page } from '../../components/Page';
import { Title } from '../../components/Title';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';

export const Privacy = () => {
  const { translate } = useTranslationContext();
  return (
    <Page>
      <Title>{translate('privacy.title')}</Title>
    </Page>
  );
};