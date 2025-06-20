import { Button, Icon } from '@components';

export const IconBtn = ({ className = '', name, type, value = {}, onClick, ariaLabel }) => {    
  return (
    <Button.Base
      type="button"
      name={name}
      className={className}
      aria-label={ariaLabel || name}
      onClick={onClick}
    >
      <Icon.Lucide type={type} value={value} />
    </Button.Base>
  );
};
