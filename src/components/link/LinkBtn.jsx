import { Link } from 'react-router-dom';
import { Icon } from '@components';

export const LinkBtn = ({
  to,
  icon,
  label = null,
  className = '',
  ...props
}) => {
  return (
    <Link to={to} className={`${className}`} {...props}>
      {label ? <span>{label}</span> : <Icon.React type={icon} />}
    </Link>
  );
};