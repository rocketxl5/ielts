import { Link } from 'react-router-dom';
import { Title } from '@components';

const Nav = ({ links, title }) => {
  return (
    <section>
      <Title variant="section">{title}</Title>
      <ul className="pl-2">
        {links.map((link, i) => {
          const { titleKey, label, url } = link;          
          return (
            <li key={i}>
              <Link
                to={url}
                state={{ titleKey: titleKey }}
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
