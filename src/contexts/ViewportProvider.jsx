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
    // Detect if the device supports touch events
   

    const handleResize = () => {
      const width = window.innerWidth;
      // Update breakpoint states
      setIsTouch(
        ('ontouchstart' in window || navigator.maxTouchPoints > 0) &&
          width <= 1024
      );
      setIsMobile(width < 1024);
      setIsPhone(width < 640);
      setIsTablet(width >= 640 && width < 1024);
      setIsDesktop(width > 1024);
      setViewportWidth(width);
    };
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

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