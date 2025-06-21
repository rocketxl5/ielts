import { Link } from 'react-router-dom';
import { Title } from '@components';

const Legal = ({ children, links, title }) => {
  return (
    <section>
      <Title as="h3" className="title-md__left--light">
        {title}
      </Title>
      <ul className="pl-2">
        {links.map((link, i) => {
          const { label, titleKey, titleStyle, url } = link;
          return (
            <li key={i}>
              <Link
                to={url}
                state={{ titleKey: titleKey, titleStyle: titleStyle }}
                className="inline-block py-1 w-full text-responsive-base font-semibold"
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
