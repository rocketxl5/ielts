import { Link } from 'react-router-dom';
import { Icon, Title } from '@components';
import { useTranslationContext } from '@contexts';

export const LinkIcon = ({ icon }) => {
  const { key, type, url, className = '' } = icon;
  const { translate } = useTranslationContext();
  const translatedTitle = key ? translate(key)?.text : '';

  return (
    <Link to={url} className={`icon-link ${className}`} title={translatedTitle}>
      <Icon.React type={type} />
    </Link>
  );
};
