import { Page } from '../../components/Page';
import { useTranslationContext } from '../../contexts/translation/useTranslationContext';

export const Privacy = () => {
  const { translate } = useTranslationContext();
  const privacy = translate('privacy');
  console.log(privacy);

  return <Page title="privacy.title"></Page>;
};
