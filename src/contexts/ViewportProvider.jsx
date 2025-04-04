import { useState, useEffect } from 'react';
import { ViewportContext } from './ViewportContext';

export const ViewportProvider = ({ children }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(window.innerWidth);

  useEffect(() => {
    // Detect if the device supports touch events
    setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);

    const handleResize = () => {
      // Set the isMobile state based on the viewportWidth
      setViewportWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (viewportWidth <= 1024) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  }, [viewportWidth]);

  return (
    <ViewportContext.Provider
      value={{
        isMobile,
        isTouch,
      }}
    >
      {children}
    </ViewportContext.Provider>
  );
};
