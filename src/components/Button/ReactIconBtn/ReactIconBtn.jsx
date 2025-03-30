import { useNavigate } from 'react-router-dom';
import { Button } from '../Button';
import { Icon } from '../../Icon/Icon';

export const ReactIconBtn = ({ icon }) => {
  const { type, value, variant } = icon;
  const navigate = useNavigate();

  return (
    <Button
      variant={variant}
      name={type}
      handleClick={() => navigate(`/${type}`)}
    >
      <Icon type={type} value={value} />
    </Button>
  );
};