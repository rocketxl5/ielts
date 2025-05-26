import { Link } from 'react-router-dom';

export const LinkBtn = ({label, titleKey, ...rest}) => {
  return (
    <Link {...rest} state={{ titleKey: titleKey }}>
      {label}
    </Link>
  );
};
