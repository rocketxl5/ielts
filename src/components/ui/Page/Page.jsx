import { useLocation } from 'react-router-dom';
import { Title } from '@components';
import { Pages } from './Pages';
import { useTranslationContext } from '@contexts';

const pageLayout = {
  full: 'w-full', // 100%
  wide: 'w-full max-w-screen-xl', // 1280px
  large: 'w-full max-w-screen-lg', // 1024px
  base: 'w-full max-w-[960px]', // 960px
  mid: 'w-full max-w-[768px]', // 768px
  narrow: 'w-full max-w-screen-md', // 640px
};

export const Page = ({ children, hasTitle = true, layout = 'large' }) => {
  const location = useLocation();
  const { titleKey, titleStyle } = location.state || {};
  const { translate } = useTranslationContext();
  console.log(location.state);

  return (
    <main className={`${pageLayout[layout]} min-h-screen mx-auto my-8 px-4`}>
      {hasTitle && (
        <Title as="h1" className={titleStyle}>
          {titleKey ? translate(titleKey)?.title : ''}
        </Title>
      )}
      {children}
    </main>
  );
};

// Attach subpages to the layout Page component
Object.assign(Page, {
  ...Pages,
});