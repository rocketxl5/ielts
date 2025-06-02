import { useEffect, useState } from 'react';
import { useLazyLoader } from '@hooks';
import { getBlurPlaceholder } from '../../assets/utils';

export const Picture = ({ sources = [], image, isLazy = false }) => {
  const { position = 'center', src, alt = '' } = image || {};
  const lowResUrl = isLazy ? getBlurPlaceholder(src) : src;

  const { loadedSrc, hasLoaded } = isLazy
    ? useLazyLoader(src, lowResUrl)
    : { loadedSrc: src, hasLoaded: true };

  const [preloadedSrc, setPreloadedSrc] = useState(null);

  // Preload logic for non-lazy mode
  useEffect(() => {
    if (!isLazy && src) {
      const img = new Image();
      img.src = src;
      img.onload = () => setPreloadedSrc(src);
    }
  }, [src, isLazy]);

  const finalSrc = isLazy ? loadedSrc : preloadedSrc || src;

  if (!finalSrc) return null; // or a loader/spinner placeholder

  return (
    <picture className="relative h-full">
      {sources.map((source, i) => (
        <source
          key={i}
          type={source.type}
          media={source.media}
          srcSet={source.srcset}
        />
      ))}
      <img
        src={finalSrc}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          isLazy && !hasLoaded ? 'opacity-30 blur-sm' : 'opacity-100'
        } ${
          position === 'left'
            ? 'object-[80%_center]'
            : position === 'right'
              ? 'object-[40%_center]'
              : 'object-center'
        }`}
        loading={isLazy ? 'lazy' : 'eager'}
        decoding="async"
      />
    </picture>
  );
};
