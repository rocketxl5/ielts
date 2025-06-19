import { Outlet } from 'react-router-dom';
import { Header, Footer } from '@components';
import { useTranslationContext } from '@contexts';
import { useRouteVisibility } from '@hooks';

export const PublicLayout = () => {
  const { translate } = useTranslationContext();
  const common = translate('common');
  const { showHeader } = useRouteVisibility({
    hideHeaderOn: ['/signin', '/signup', '/code'],
    hideFooterOn: ['/signin', '/signup', '/code'],
  });

  return (
    <div className="flex flex-col h-full min-h-screen">
      {showHeader && <Header />}
      <Outlet />
      <Footer
        sections={translate('footer.section')}
        copyright={common.appCopyright.text}
      />
    </div>
  );
};