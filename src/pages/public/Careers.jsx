import { Page } from '../../components/Page';
import { Title } from '../../components/Title';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';

export const Careers = () => {
  const { translate } = useTranslationContext();
  return (
    <Page>
      <Title>{translate('careers.title')}</Title>
    </Page>
  );
};