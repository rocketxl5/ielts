import { useNavigate } from 'react-router-dom';
import { Button } from '../Button';
import { Icon } from '../../Icon/Icon';

export const AuthBtn = () => {
  const navigate = useNavigate();

  return (
    <Button
      variant="headerIconBtn"
      name="login"
      handleClick={() => navigate('/signin')}
    >
      <Icon type="auth" value={{ color: '#F1F5F9', size: '30px' }} />
    </Button>
  );
};
