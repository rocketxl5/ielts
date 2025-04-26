import { Link } from 'react-router-dom';
import { Icon } from '../icon/Icon';
import { Title } from '../title/Title';
import { ReactIconBtn } from '../button/reactIconBtn/ReactIconBtn';

export const Section = ({ section, icons }) => {
  const { title, type, text = '', links, href } = section;
  // console.log(icons);

  const value = {
    color: '#F1F5F9',
    size: '2rem',
  };
  return (
    <section>
      <Title variant="footer">{title}</Title>
      {type === 'navigation' ? (
        <ul className="pl-2">
          {links.map((link, i) => {
            return (
              <li key={i}>
                <Link
                  className="inline-block py-1 w-full text-base"
                  to={{
                    pathname: link.url,
                  }}
                >
                  {link.text}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : type === 'contact' ? (
        <div className="px-2">
          <a
            href={`mailto:${href}`}
            className="inline-block bg-slate-100 text-stone-800 rounded-xl px-5 py-2 font-bold shadow-sm hover:bg-slate-200 transition"
          >
            {text}
          </a>
        </div>
      ) : type === 'social' ? (
        <ul className="flex gap-8 pl-2 mb-4">
          {icons?.map((icon, i) => {
            const { text, type, url } = icon;
            return (
              <a
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={text}
              >
                <Icon type={type} value={value} />
              </a>
            );
          })}
        </ul>
      ) : (
        <></>
      )}
    </section>
  );
};
