import { useParams } from 'react-router-dom';
import { Title } from './Title';
import { useTranslationContext } from '../contexts/translation/useTranslationContext';

export const Page = ({ children, title = null }) => {
  const route = useParams();
  const { translate } = useTranslationContext();

  return (
    <main className="min-h-screen max-w-[1024px] w-full mx-auto px-8 xsm:px-10 2xsm:px-12 bg-red-400">
      <Title
        title={
          title
            ? translate(title)
            : // if title is null, use url name property
              route.name
                .split('-')
                .map(
                  (str) => `${str.charAt(0).toUpperCase() + str.substring(1)} `
                )
        }
        variant="page"
      />
      {children}
    </main>
  );
};
