import { Icon, Title } from '@components';
import { useTranslationContext } from '@contexts';

const Social = ({ children, title }) => {
  const { translate } = useTranslationContext();
  const icons = translate('social.icon');

  return (
    <section>
      <Title as="h3" className="title-md__left--light">
        {title}
      </Title>
      <ul className="flex gap-8 pl-2 mb-4">
        {icons.map((icon) => {
          const { key, href, text, type } = icon;
          return (
            <a
              key={key}
              href={href}
              aria-label={text}
              target="_blank"
              rel="noreferrer"
            >
              <Icon.React type={type} value={{ className: 'light-icon' }} />
            </a>
          );
        })}
      </ul>
    </section>
  );
};

export default Social;
