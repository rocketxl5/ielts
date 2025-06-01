export const Title = ({
  as = 'h2', // default to h2
  children,
  className = '',
  ...props
}) => {
  const HeadingTag = as;

  return (
    <HeadingTag className={className} {...props}>
      {children}
    </HeadingTag>
  );
};
