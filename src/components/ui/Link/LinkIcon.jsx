import { Link } from 'react-router-dom';
import { Icon } from '@components';

export const LinkIcon = (props) => {
  const { className, titleKey, titleStyle, type, url } = props;
console.log(className);

return (
  <Link to={url} state={{ titleKey: titleKey, titleStyle: titleStyle }}>
    <Icon.React type={type} value={{ className }} />
  </Link>
);
};
