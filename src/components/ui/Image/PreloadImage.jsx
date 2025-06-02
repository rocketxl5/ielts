// PreloadImage.jsx
import { useEffect, cloneElement } from 'react';
import { useLoadImage } from '@hooks';

export const PreloadImage = ({
  src,
  alt = '',
  className = '',
  style = {},
  ...rest
}) => {
  const { imageElement, error, preloadImage } = useLoadImage();

  useEffect(() => {
    if (src) {
      preloadImage(src);
    }
  }, [src, preloadImage]);

  if (error) {
    return <div>Failed to load image</div>;
  }

  // While loading, you could show a placeholder or nothing
  if (!imageElement) {
    return <div
      className={`bg-slate-400 ${className || ''}`}
      // Don't apply inline width/height here, rely on classes
      {...rest}
    />
  }

  // Render the preloaded <img> but add props & styles
  return (
    <>
      {cloneElement(imageElement, {
        alt,
        className: `object-cover ${className}`,
        style,
        decoding: 'async',
        ...rest,
      })}
    </>
  );
};
