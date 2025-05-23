import { Link } from 'react-router-dom';
import { Button, Image, LinkBtn, Title } from '@components';

const Course = ({ card, cardWidth, isScrollable = false }) => {
  const wrapperClasses = [
    'w-full',
    'shadow-md',
    'rounded-2xl',
    'bg-slate-50',
    'pb-4',
    isScrollable && 'flex-none snap-start',
  ]
    .filter(Boolean)
    .join(' ');

  const { header, body, footer } = card;
  const { button, link } = footer;
  const { key, label, url, variant } = link;
  // console.log(card);
  
  return (
    <div
      className={wrapperClasses}
      style={isScrollable && { maxWidth: cardWidth }}
    >
      <div className="flex flex-col h-full gap-2">
        <header className="w-full rounded-t-2xl border-slate-100">
          <Image
            className="inline-block w-full h-auto rounded-t-2xl"
            {...header.image}
          />
        </header>
        <section className="flex-1 flex flex-col justify-start bg-slate-50 tracking-tight leading-snug">
          <Title variant="card">{body.title}</Title>
          <p className="px-4 py-2 sm:text-sm text-stone-700 leading-snug">
            {body.text}
          </p>
        </section>
        <footer className="flex justify-evenly gap-2">
          <LinkBtn
            className={variant}
            to={url}
            label={label}
            state={{ titleKey: key }}
          />
          <Button.Base>{}</Button.Base>
        </footer>
      </div>
    </div>
  );
};

export default Course;
