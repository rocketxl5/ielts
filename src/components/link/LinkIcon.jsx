import { Link } from 'react-router-dom';
import { Icon, Title } from '@components';

export const LinkIcon = (props) => {
  const { className, titleKey, type, url } = props;
  return (
    <Link to={url} state={{titleKey: titleKey}}>
      <Icon.React type={type} className={className} />
    </Link>
  );
};
