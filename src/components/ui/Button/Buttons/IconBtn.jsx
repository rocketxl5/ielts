import { Button, Icon } from '@components';

export const IconBtn = ({
  btnStyle = '',
  iconStyle = '',
  name,
  type,
  value = {},
  onClick,
  ariaLabel,
}) => {
  return (
    <Button.Base
      type="button"
      name={name}
      className={btnStyle}
      aria-label={ariaLabel || name}
      onClick={onClick}
    >
      <Icon.Lucide type={type} className={iconStyle} />
    </Button.Base>
  );
};
