import { Page } from '../../components/Page';
import { Title } from '../../components/Title';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';

export const SiteMap = () => {
  const { translate } = useTranslationContext();
  return (
    <Page>
      <Title>{translate('sitemap.title')}</Title>
    </Page>
  );
}