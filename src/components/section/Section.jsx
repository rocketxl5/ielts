import { Link, useNavigate } from 'react-router-dom';
import { Title } from '../Title';
import { ReactIconBtn } from '../button/reactIconBtn/ReactIconBtn';

export const Section = ({ section }) => {
  console.log(section);

  const { title, type, text = '', links, href, icons } = section;
  const navigate = useNavigate();
  const value = {
    color: '#F1F5F9',
    size: '2rem',
  };
  return (
    <section>
      <Title title={title} variant="section" />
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
          {icons.map((icon, i) => {
            const { type, url } = icon;
            return (
              <li key={i} className="inline-block">
                <ReactIconBtn
                  icon={{
                    type: type,
                    value: value,
                    variant: 'headerIconBtn',
                  }}
                  handleClick={() => navigate(url)}
                />
              </li>
            );
          })}
        </ul>
      ) : (
        <></>
      )}
    </section>
  );
};