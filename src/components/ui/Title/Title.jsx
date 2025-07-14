import { getTitleClasses, titleConfig } from './utils/titleConfig';

export const Title = ({
  preset = '',
  as,
  size,
  align,
  weight,
  color,
  underline,
  className = '',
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
    underline,
    className,
  });

  return (
    <Tag className={combinedClassName} {...props}>
      {children}
    </Tag>
  );
};
