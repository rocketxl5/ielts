import { Page } from '../../components/Page';
import { Title } from '../../components/Title';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';

export const Signup = () => {
  const { translate } = useTranslationContext();
  return (
    <Page>
      <Title>{translate('signup.title')}</Title>
    </Page>
  );
};