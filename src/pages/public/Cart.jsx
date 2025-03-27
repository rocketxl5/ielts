import { Page } from '../../components/Page';
import { Title } from '../../components/Title';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';

export const Cart = () => {
  const { translate } = useTranslationContext();
  return (
    <Page>
      <Title>{translate('cart.title')}</Title>
    </Page>
  );
};
