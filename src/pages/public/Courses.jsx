import { useLocation } from 'react-router-dom';
import { Page } from '../../components/Page';
import { Title } from '../../components/Title/Title';
import { useTranslationContext } from '../../contexts/translation/useTranslationContext';

export const Courses = () => {
  const location = useLocation();
  const { titleKey } = location.state || {};
  console.log(location);

  const { translate } = useTranslationContext();
  const translatedTitle = titleKey ? translate(titleKey)?.text : '';
  console.log(translatedTitle);

  return (
    <Page>
      <Title variant="page">{translatedTitle}</Title>
    </Page>
  );
};
