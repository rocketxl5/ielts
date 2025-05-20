import { Link } from 'react-router-dom';
import { Icon, Title } from '@components';

export const LinkIcon = ({className, icon}) => {
  const { key, type, url } = icon;
  return (
    <Link to={url} state={{titleKey: key}}>
      <Icon.React type={type} className={className} />
    </Link>
  );
};
