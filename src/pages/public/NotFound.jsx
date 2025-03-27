import { Page } from '../../components/Page';
import { Title } from '../../components/Title';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';

export const NotFound = () => {
  const { translate } = useTranslationContext();
  return (
    <Page>
      <Title>{translate('notfound.title')}</Title>
    </Page>
  );
};