import { Link } from 'react-router-dom';
import { Title } from '@components';

const Legal = ({ children, links, title }) => {
  return (
    <section>
      <Title variant="section" color="light" underline="light">
        {title}
      </Title>
      <ul className="pl-2">
        {links.map((link, i) => {
          const { label, titleKey, url } = link;
          return (
            <li key={i}>
              <Link
                to={url}
                state={{ titleKey: titleKey }}
                className="inline-block py-1 w-full text-responsive-md"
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

export default Legal;
