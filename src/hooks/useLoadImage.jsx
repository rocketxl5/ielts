import { useState, useCallback } from 'react';

export const useLoadImage = () => {
  const [imageElement, setImageElement] = useState(null);
  const [error, setError] = useState(null);

  const preloadImage = useCallback((url) => {
    setError(null);
    setImageElement(null);

    const img = new Image();
    img.src = url;
    img.alt = 'Preloaded image';

    img.onload = () => {
      setImageElement(
        <img
          src={img.src}
          alt={img.alt}
          className="slide-image"
          name="slide-image"
        />
      );
    };
    img.onerror = (e) => {
      setError(e);
      console.error('Image preload failed:', e);
    };
  }, []);

  return { imageElement, error, preloadImage };
};
