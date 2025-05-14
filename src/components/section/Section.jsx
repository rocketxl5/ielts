import { Link } from 'react-router-dom';
import { Icon, Title } from '@components';
import { useTranslationContext } from '@contexts';

export const Section = ({ section }) => {
  console.log(section);

  const { type, title, anchor, links, href } = section;
  const { translate } = useTranslationContext();
  const socialIcons = translate('social.icon');

  const value = {
    color: '#F1F5F9',
    size: '2rem',
  };
  return (
    <section>
      <Title variant="footer">{title}</Title>
      {type === 'nav' ? (
        <ul className="pl-2">
          {links.map((link, i) => {
            return (
              <li key={i}>
                <Link
                  className="inline-block py-1 w-full text-base"
                  to={{
                    pathname: link.url,
                  }}
                  state={{ titleKey: link.key }}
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
            {anchor.text}
          </a>
        </div>
      ) : type === 'social' ? (
        <ul className="flex gap-8 pl-2 mb-4">
          {socialIcons.map((icon, i) => {
            const { text, type, href } = icon;
            return (
              <a
                key={i}
                href={href}
                target="_blank"
                title={text}
                rel="noopener noreferrer"
                aria-label={text}
              >
                <Icon.React type={type} value={value} />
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
