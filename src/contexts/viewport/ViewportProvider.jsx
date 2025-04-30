import { useState, useEffect } from 'react';
import { ViewportContext } from './ViewportContext';

// Utility function to detect touch support
const detectTouchSupport = () => {
  return (
    'ontouchstart' in window ||
    (navigator.maxTouchPoints && navigator.maxTouchPoints > 1) ||
    window.matchMedia('(pointer: coarse)').matches
  );
};

export const ViewportProvider = ({ children }) => {
  const isClient = typeof window !== 'undefined';

  // State to track viewport width and orientation
  const [viewportWidth, setViewportWidth] = useState(isClient ? window.innerWidth : 1024);
  const [isPortrait, setIsPortrait] = useState(isClient ? window.innerHeight > window.innerWidth : false);

  // State to track if the device supports touch input
  const [isTouch, setIsTouch] = useState(false);

  // Effect to handle window resizing and orientation changes
  useEffect(() => {
    if (!isClient) return;

    // Detect touch support once
    setIsTouch(detectTouchSupport());

    const handleResize = () => {
      setViewportWidth(window.innerWidth);
      setIsPortrait(window.innerHeight > window.innerWidth);
    };

    // Listen for resize and orientationchange events
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    // Cleanup listeners on unmount
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, [isClient]);

  // Dynamic flags based on viewport width
  const isPhone = viewportWidth <= 576;
  const isMid = viewportWidth > 576 && viewportWidth <= 640;
  const isTablet = viewportWidth > 640 && viewportWidth <= 1024;
  const isMobile = viewportWidth <= 1024;
  const isDesktop = viewportWidth > 1024;

  return (
    <ViewportContext.Provider
      value={{
        isMobile,
        isMid,
        isTouch,
        isPhone,
        isTablet,
        isDesktop, // this will now update dynamically on resize
        isPortrait,
        viewportWidth,
      }}
    >
      {children}
    </ViewportContext.Provider>
  );
};
