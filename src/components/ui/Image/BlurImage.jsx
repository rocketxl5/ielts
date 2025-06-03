// BlurImage.jsx
import { useLazyLoader } from '@hooks';
// import { getLowResUrl } from '@/assets/utils';
import { getBlurPlaceholder } from '@/assets/utils';

export const BlurImage = ({ src, alt = '', width, height, className = '', style = {}, ...rest }) => {
  const lowResUrl = getBlurPlaceholder(src);
  const { loadedSrc, hasLoaded } = useLazyLoader(src, lowResUrl);

  return (
    <img
      src={loadedSrc}
      alt={alt}
      width={width}
      height={height}
      className={`transition-opacity duration-300 ${hasLoaded ? 'opacity-100' : 'opacity-30 blur-sm'} ${className}`}
      style={style}
      loading="lazy"
      referrerPolicy="no-referrer"
      decoding="async"
      {...rest}
    />
  );
};
