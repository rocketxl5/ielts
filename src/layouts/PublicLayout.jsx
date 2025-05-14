import { Outlet } from 'react-router-dom';
import { Header, Footer } from '@layouts';
import { useTranslationContext } from '@contexts';
export const PublicLayout = () => {
  const { translate } = useTranslationContext();
  const sections = translate('footer.section');
  // console.log(translate('footer'));

  return (
    <div className="flex flex-col h-full min-h-screen">
      <Header />
      <Outlet />
      <Footer sections={sections} />
    </div>
  );
};