import { Page } from '../../components/Page';
import { Title } from '../../components/Title';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';

export const Signin = () => {
  const { translate } = useTranslationContext();
  return (
    <Page>
      <Title>{translate('signin.title')}</Title>
    </Page>
  );
};
