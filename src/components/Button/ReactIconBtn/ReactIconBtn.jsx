import { Button } from '../Button';
import { Icon } from '../../Icon/Icon';

export const ReactIconBtn = ({ icon, handleClick }) => {
  const { type, value, variant } = icon;
  return (
    <Button variant={variant} name={type} handleClick={handleClick}>
      <Icon type={type} value={value} />
    </Button>
  );
};
