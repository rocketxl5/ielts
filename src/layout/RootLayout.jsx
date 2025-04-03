import { Outlet } from 'react-router-dom';
import { HideMenu } from '../utils/HideMenu';
import { Overlay } from '../utils/Overlay';
import { ScrollToTop } from '../utils/ScrollToTop';
import { useViewportContext } from '../contexts/hooks/useViewportContext';

export const RootLayout = () => {
  const { isMobile } = useViewportContext();

  return (
    <div className="min-h-screen w-full">
      {isMobile && (
        <>
          <HideMenu />
          <Overlay />
        </>
      )}
      <ScrollToTop />
      <Outlet />
    </div>
  );
};
