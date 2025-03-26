import { Page } from '../../components/Page';
import { Title } from '../../components/Title';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';

export const Teachers = () => {
  const { translate } = useTranslationContext();
  return (
    <Page>
      <Title>{translate('teachers.title')}</Title>
    </Page>
  );
};