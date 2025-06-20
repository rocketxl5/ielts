import { Link } from 'react-router-dom';
import { Icon } from '@components';

export const LinkIcon = (props) => {
  const { className, titleKey, titleStyle, type, url } = props;
  return (
    <Link to={url} state={{ titleKey: titleKey, titleStyle: titleStyle }}>
      <Icon.Lucide type={type} className={className} />
    </Link>
  );
};
