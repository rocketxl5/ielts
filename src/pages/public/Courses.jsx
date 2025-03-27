import { Page } from '../../components/Page';
import { Title } from '../../components/Title';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';

export const Courses = () => {
  const { translate } = useTranslationContext();
  return (
    <Page>
      <Title>{translate('courses.title')}</Title>
    </Page>
  );
};
