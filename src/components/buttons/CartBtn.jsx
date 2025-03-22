import { useNavigate } from 'react-router-dom';
import { Button } from '../Button';
import { Icon } from '../Icon';

export const CartBtn = () => {
  const navigate = useNavigate();

  return (
    <Button
      style="icon"
      name="cart"
      title="Shopping Cart"
      onClick={() => navigate('/cart')}
    >
      <Icon type="cart" value={{ color: '#F1F5F9', size: '30px' }} />
    </Button>
  );
};
