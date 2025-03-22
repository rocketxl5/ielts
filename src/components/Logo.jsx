import { Link } from 'react-router-dom';

export const Logo = ({logo, title}) => {
  return (
    <Link to="/" className="logo" title={title}>
      <img src={logo} alt={title} />
    </Link>
  );
};

