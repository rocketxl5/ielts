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

const size =
  viewportWidth <= 480
    ? 'small'
    : viewportWidth <= 524
      ? 'compact'
      : viewportWidth <= 768
        ? 'medium'
        : viewportWidth <= 1024
          ? 'large'
          : viewportWidth <= 1280
            ? 'xlarge'
            : 'xxlarge';

// Dynamic flags based on viewport width
const isSmallViewport = viewportWidth <= 480;
const isMediumViewport = viewportWidth > 578 && viewportWidth <= 640;
const isLargeViewport = viewportWidth <= 1024;
const isXLargeViewport = viewportWidth > 1024;
const is2XLargeViewport = viewportWidth >= 1280;
const isWideViewport = viewportWidth > 1324;

return (
  <ViewportContext.Provider
    value={{
      isLargeViewport,
      isMediumViewport,
      isTouch,
      isSmallViewport,
      isXLargeViewport, // this will now update dynamically on resize
      is2XLargeViewport,
      isWideViewport,
      isPortrait,
      size,
    }}
  >
    {children}
  </ViewportContext.Provider>
);
};
