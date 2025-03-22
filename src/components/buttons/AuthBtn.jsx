import { useNavigate } from 'react-router-dom';
import { Button } from '../Button';
import { Icon } from '../Icon';

export const AutnBtn = () => {
  const navigate = useNavigate();

  return (
    <Button
      style="icon"
      name="login"
      title="Login"
      onClick={() => navigate('/signin')}
    >
      <Icon type="auth" value={{ color: '#F1F5F9', size: '30px' }} />
    </Button>
  );
};
