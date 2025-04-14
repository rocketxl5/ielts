import { useState, useEffect } from 'react';
import { ViewportContext } from './ViewportContext';

export const ViewportProvider = ({ children }) => {
  // --- State setup ---

  // Check if the screen width is considered mobile (<= 1024px)
  const [isMobile, setIsMobile] = useState(false);

  // Detect if the device supports touch input
  const [isTouch, setIsTouch] = useState(false);

  // Is a phone-size screen? (<= 640px)
  const [isPhone, setIsPhone] = useState(false);

  // Is a tablet-size screen? (> 640px and <= 1024px)
  const [isTablet, setIsTablet] = useState(false);

  // Is a desktop-size screen? (> 1024px)
  const [isDesktop, setIsDesktop] = useState(false);

  // Track the current width of the viewport
  const [viewportWidth, setViewportWidth] = useState(window.innerWidth);

  // Detect if the screen is in portrait orientation
  const [isPortrait, setIsPortrait] = useState(
    window.innerHeight > window.innerWidth
  );

  // --- Effect: On mount, setup listeners for resize/orientation changes ---
  useEffect(() => {
    // Detect if the device is touch-capable
    setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);

    // Handle changes in window size or orientation
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
      setIsPortrait(window.innerHeight > window.innerWidth);
    };

    // Listen for resize (triggered on rotation and resizing)
    window.addEventListener('resize', handleResize);

    // Optional: orientationchange for some older devices
    window.addEventListener('orientationchange', handleResize);

    // Cleanup listeners on unmount
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  // --- Effect: Update layout flags when viewport width changes ---
  useEffect(() => {
    setIsMobile(viewportWidth <= 1024);
    setIsPhone(viewportWidth <= 480);
    setIsTablet(viewportWidth > 640 && viewportWidth <= 1024);
    setIsDesktop(viewportWidth > 1024);
  }, [viewportWidth]);

  // --- Provide all layout and device info to context consumers ---
  return (
    <ViewportContext.Provider
      value={{
        isMobile,
        isTouch,
        isPhone,
        isTablet,
        isDesktop,
        isPortrait,
        viewportWidth,
      }}
    >
      {children}
    </ViewportContext.Provider>
  );
};
