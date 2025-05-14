import { Outlet } from 'react-router-dom';
import { HideMenu, Overlay, ScrollToTop } from '@utils';
import { useViewportContext } from '@contexts';

export const RootLayout = () => {
  const { isMobile } = useViewportContext();

  return (
    <div className="min-h-screen w-full">
      {isMobile && (
        <>
          <HideMenu />
          <Overlay variant="menu" />
        </>
      )}
      <ScrollToTop />
      <Outlet />
    </div>
  );
};
