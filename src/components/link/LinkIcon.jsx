import { Link } from 'react-router-dom';
import { Icon } from '../icon/Icon';

export const LinkIcon = ({ to, icon, label = null, className= '', ...props }) => {
    return (
      <Link
        to={to}
        className={`icon-link ${className}`}
        {...props}
      >
        <Icon type={icon} value={{className : 'light-icon'}}/>
        {label && <span className="ml-2">{label}</span>}
      </Link>
    );
  };