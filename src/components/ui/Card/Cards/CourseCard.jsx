import { Link } from 'react-router-dom';
import { Button, PreloadImage, Title } from '@components';

const CourseCard = ({ btnSize, card, cardWidth, isScrollable = false }) => {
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
        <div className="flex flex-col h-full my-4">
          {/* <Title variant="card" isBase={false}>
            {title}
          </Title> */}
          <p
            dangerouslySetInnerHTML={{
              __html: text,
            }}
            className="px-4 text-md text-stone-900 flex-1 bg-slate-50 tracking-tight leading-snug"
          />
        </div>
        <footer className="flex items-center gap-4 px-4">
          {buttons.map((button, i) => {
            const { label, ...rest } = button;
            return (
              <Button.Base key={i} {...rest} size={btnSize}>
                {label}
              </Button.Base>
            );
          })}
        </footer>
      </div>
    </div>
  );
};

export default CourseCard;
