import { Link } from 'react-router-dom';
import { Icon } from '@components';
import { useTranslationContext } from '../../contexts/translation/useTranslationContext';
import { Title } from '../Title/Title';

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