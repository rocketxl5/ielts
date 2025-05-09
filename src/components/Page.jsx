import { useLocation } from 'react-router-dom';
import { Title } from './Title/Title';
import { useTranslationContext } from '../contexts/translation/useTranslationContext';

export const Page = ({ children }) => {
  const location = useLocation();
  const { titleKey } = location.state || {};
  const { translate } = useTranslationContext();
  const translatedTitle = titleKey ? translate(titleKey)?.text : '';
  return (
    <main className="min-h-screen max-w-[1024px] w-full mx-auto my-8 px-4">
      <Title variant={'page'}>{translatedTitle}</Title>
      {children}
    </main>
  );
};
