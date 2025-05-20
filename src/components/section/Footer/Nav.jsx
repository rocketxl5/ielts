import { Link } from 'react-router-dom';
import { Title } from '@components';

const Nav = ({ links, title }) => {
  return (
    <section>
      <Title variant="section">{title}</Title>
      <ul className="pl-2">
        {links.map((link) => {
          const { key, label, url } = link;          
          return (
            <li key={key}>
              <Link
                to={url}
                state={{ titleKey: key }}
                className="inline-block py-1 w-full text-base"
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default Nav;
