import { Page } from '../../components/Page';
import { Title } from '../../components/Title';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';

export const MockTests = () => {
  const { translate } = useTranslationContext();
  return (
    <Page>
      <Title>{translate('mocktests.title')}</Title>
    </Page>
  );
};