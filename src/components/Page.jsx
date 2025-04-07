import { useParams } from 'react-router-dom';
import { Title } from './Title';
import { useTranslationContext } from '../contexts/hooks/useTranslationContext';

export const Page = ({ children, title = null }) => {
  const route = useParams();
  const { translate } = useTranslationContext();

  return (
    <div className="min-h-screen max-w-[1024px] w-full mx-auto">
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
    </div>
  );
};
