const fontSize = {
  xsm: 'text-responsive-xsm',
  sm: 'text-responsive-sm',
  base: 'text-responsive-base',
  md: 'text-responsive-md',
  lg: 'text-responsive-lg',
  xl: 'text-responsive-xl',
  banner: 'text-responsive-xl font-bold mb-4',
};

export const Title = ({
  as = 'h2', // default to h2
  children,
  className = '',
  variant = '',
  ...props
}) => {
  const HeadingTag = as;
  const size = fontSize[variant] || variant;

  return (
    <HeadingTag className={`${size} ${className}`} {...props}>
      {children}
    </HeadingTag>
  );
};
