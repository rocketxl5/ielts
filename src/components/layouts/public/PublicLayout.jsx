import { Outlet } from 'react-router-dom';
import { Header, Footer } from '@components';
import { useTranslationContext } from '@contexts';
export const PublicLayout = () => {
  const { translate } = useTranslationContext();
  return (
    <div className="flex flex-col h-full min-h-screen">
      <Header />
      <Outlet />
      <Footer
        sections={translate('footer.section')}
        copyright={translate('common.appCopyRight')}
      />
    </div>
  );
};