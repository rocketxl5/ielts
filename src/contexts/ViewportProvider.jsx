import { useState, useEffect } from 'react';
import { ViewportContext } from './ViewportContext';

export const ViewportProvider = ({ children }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [isPhone, setIsPhone] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(window.innerWidth);

  useEffect(() => {
    setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    setIsMobile(viewportWidth < 1024);
    setIsPhone(viewportWidth < 640);
    setIsTablet(viewportWidth >= 640 && viewportWidth < 1024);
    setIsDesktop(viewportWidth > 1024);
  }, [viewportWidth]);

  return (
    <ViewportContext.Provider
      value={{
        isMobile,
        isTouch,
        isPhone,
        isTablet,
        isDesktop,
        viewportWidth,
      }}
    >
      {children}
    </ViewportContext.Provider>
  );
};