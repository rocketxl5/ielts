import { Link } from 'react-router-dom';

export const LinkBtn = ({ label, titleKey, titleStyle, ...rest }) => {
  // console.log(rest);

  return (
    <Link {...rest} state={{ titleKey: titleKey, titleStyle: titleStyle }}>
      {label}
    </Link>
  );
};
