import { Link } from 'react-router-dom';
import { Icon } from '@components';

export const LinkBtn = ({
  icon = null,
  label = null,
  ...props
}) => {
  // console.log(props);
  
  return (
    <Link {...props}>
      {label ? <span>{label}</span> : <Icon.React type={icon} />}
    </Link>
  );
};