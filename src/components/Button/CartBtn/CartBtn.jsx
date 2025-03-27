import { useNavigate } from 'react-router-dom';
import { Button } from '../Button';
import { Icon } from '../../Icon/Icon';

export const CartBtn = () => {
  const navigate = useNavigate();

  return (
    <Button
      variant="headerIconBtn"
      name="cart"
      handleClick={() => navigate('/cart')}
    >
      <Icon type="cart" value={{ color: '#F1F5F9', size: '30px' }} />
    </Button>
  );
};
