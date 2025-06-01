import { useState, useEffect } from 'react';

export const useLazyLoader = (src, placeholder) => {
  const [loadedSrc, setLoadedSrc] = useState(placeholder || '');
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    if (src) {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        setLoadedSrc(src);
        setHasLoaded(true);
      };
    }
  }, [src]);

  return { loadedSrc, hasLoaded };
};