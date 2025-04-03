import { Link } from 'react-router-dom';

export const Logo = ({logo, title}) => {
  return (
    <Link to="/" className="flex items-center min-w-12 max-w-32 mr-auto ml-2.5">
      <img className="w-full" src={logo} alt={title} />
    </Link>
  );
};

