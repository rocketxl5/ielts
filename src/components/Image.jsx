import { useLazyLoader } from '@hooks';
import { getLowResUrl } from '@/assets/utils/';

export const Image = ({
  src,
  alt = '',
  width,
  height,
  className = '',
  style = {},
  ...rest
}) => {
  if (!src) {
    console.warn('Image component missing src');
    return null;
  }
  const lowResUrl = getLowResUrl(src);
  const { loadedSrc, hasLoaded } = useLazyLoader(src, lowResUrl);

  return (
    <img
      src={loadedSrc}
      alt={alt}
      width={width}
      height={height}
      className={`transition-opacity duration-300 ${hasLoaded ? 'opacity-100' : 'opacity-30 blur-sm'} ${className}`}
      // className={`object-cover ${className}`}
      style={style}
      loading="lazy"
      decoding="async"
      {...rest}
    />
  );
};
