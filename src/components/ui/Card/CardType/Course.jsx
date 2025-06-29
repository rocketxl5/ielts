import { Link } from 'react-router-dom';
import { Button, PreloadImage, LinkBtn, Title } from '@components';

const Course = ({ btnSize, card, cardWidth, isScrollable = false }) => {
  const wrapperClasses = [
    'w-full',
    'shadow-md',
    'rounded-lg',
    'bg-slate-50',
    'pb-4',
    isScrollable && 'flex-none snap-start',
  ]
    .filter(Boolean)
    .join(' ');

  const { buttons, image, text, title } = card;

  return (
    <div
      className={wrapperClasses}
      style={isScrollable && { maxWidth: cardWidth }}
    >
      <div className="flex flex-col h-full">
        <header className="w-full">
          <PreloadImage
            className="inline-block w-full h-auto rounded-t-lg"
            {...image}
          />
        </header>
        <div className="flex flex-col h-full mb-4">
          <Title as="h3" className="card-title mb-2">
            {title}
          </Title>
          <p
            dangerouslySetInnerHTML={{
              __html: text,
            }}
            className="px-4 text-responsive-xsm text-stone-900 flex-1 bg-slate-50 tracking-tight leading-snug"
          />
        </div>
        <footer className="flex items-center gap-4 px-4">
          {buttons.map((button, i) => {
            const { label, ...rest } = button;
            return (
              <Button.Root key={i} {...rest} size={btnSize}>
                {label}
              </Button.Root>
            );
          })}
        </footer>
      </div>
    </div>
  );
};

export default Course;
