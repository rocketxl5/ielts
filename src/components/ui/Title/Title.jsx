import { getTitleClasses, titleConfig } from './utils/titleConfig';

export const Title = ({
  preset = '',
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
    preset,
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

