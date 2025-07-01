import { Outlet } from 'react-router-dom';
import { HideMenu, Overlay, ScrollToTop } from '@helpers';
import { useViewportContext } from '@contexts';

export const RootLayout = () => {
  const { isLargeViewport } = useViewportContext();

  return (
    <div className="min-h-screen w-full">
      {isLargeViewport && (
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
