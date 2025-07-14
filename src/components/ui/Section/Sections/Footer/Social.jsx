import { Icon, Title } from '@components';
import { useTranslationContext } from '@contexts';

const Social = ({ children, title }) => {
  const { translate } = useTranslationContext();
  const icons = translate('social.icon');

  return (
    <section>
      <Title variant="section" color="light" underline="light" margin="lg">
        {title}
      </Title>
      <ul className="flex gap-8 pl-2 mb-4">
        {icons.map((icon) => {
          const { key, href, text, type } = icon;
          return (
            <a
              className="w-8 sm:w-12"
              key={key}
              href={href}
              aria-label={text}
              target="_blank"
              rel="noreferrer"
            >
              <Icon.React type={type} variant={'light'} size={'xxl'} />
            </a>
          );
        })}
      </ul>
    </section>
  );
};

export default Social;
