import { Link } from 'react-router-dom';
import { Button, PreloadImage, LinkBtn, Title } from '@components';

const Course = ({ card, cardWidth, isScrollable = false }) => {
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

  const { header, body, footer } = card;
  const { button, link } = footer;
  const { label, ...rest } = button;

  // console.log(link);

  return (
    <div
      className={wrapperClasses}
      style={isScrollable && { maxWidth: cardWidth }}
    >
      <div className="flex flex-col h-full">
        <header className="w-full mb-4">
          <PreloadImage
            className="inline-block w-full h-auto rounded-t-lg"
            {...header.image}
          />
        </header>
        <div className="flex flex-col h-full mb-4">
          {/* <Title as="h3" className="card-title">
            {body.title}
          </Title> */}
          <section className="flex-1 bg-slate-50 tracking-tight leading-snug">
            <p
              dangerouslySetInnerHTML={{
                __html: body.text,
              }}
              className="px-4 mx-2 leading-5 text-responsive-xsm text-stone-900"
            />
          </section>
        </div>
        <footer className="flex items-center flex-wrap gap-4 px-4">
          <LinkBtn {...link} />
          {label && <Button.Base {...rest}>{label}</Button.Base>}
        </footer>
      </div>
    </div>
  );
};

export default Course;
