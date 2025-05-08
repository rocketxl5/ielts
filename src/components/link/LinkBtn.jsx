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
    <Link to={to} className={`btn-link-light ${className}`} {...props}>
      <Icon.React type={icon} />
      {label && <span className="ml-2">{label}</span>}
    </Link>
  );
};