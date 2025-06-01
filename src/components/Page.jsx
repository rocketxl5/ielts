import { useLocation } from 'react-router-dom';
import { Title } from './Title/Title';
import { useTranslationContext } from '@contexts';

export const Page = ({ children, hasTitle = true }) => {
  const location = useLocation();
  const { titleKey, titleStyle } = location.state || {};
  const { translate } = useTranslationContext();

  return (
    <main className="min-h-screen max-w-[1024px] w-full mx-auto my-8 px-4">
      {hasTitle && (
        <Title as="h1" className={titleStyle}>
          {titleKey ? translate(titleKey)?.title : ''}
        </Title>
      )}
      {children}
    </main>
  );
};
