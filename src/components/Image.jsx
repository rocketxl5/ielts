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

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={`object-cover ${className}`}
      style={style}
      loading="lazy"
      decoding="async"
      {...rest}
    />
  );
};
