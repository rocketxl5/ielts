import { getTitleClasses, titleConfig } from './utils/titleConfig';

export const Title = ({
  variant = '',
  as,
  size,
  align,
  weight,
  color,
  lineHeight,
  padding,
  margin,
  underline,
  className = '',
  isBase = false,
  children,
  ...props
}) => {
  const { className: combinedClassName, as: Tag } = getTitleClasses({
    variant,
    as,
    size,
    align,
    weight,
    color,
    lineHeight,
    padding,
    margin,
    underline,
    isBase,
    className,
  });

  return (
    <Tag className={combinedClassName} {...props}>
      {children}
    </Tag>
  );
};

