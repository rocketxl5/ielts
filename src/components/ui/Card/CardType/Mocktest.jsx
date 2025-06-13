import { Button, BlurImage, LinkBtn, Title } from '@components';

const Mocktest = ({ card, cardWidth, isScrollable = false }) => {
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
  const { button = null, link } = footer;
  const { label, ...rest } = button;
  return (
    <div className="rounded-2xl shadow-md p-4 bg-slate-50 w-full flex flex-col gap-4">
      <div className="flex flex-col h-full gap-2">
        <header className="w-full rounded-t-2xl border-slate-100">
          <BlurImage
            className="inline-block w-full h-auto rounded-t-2xl"
            {...header.image}
          />
        </header>
        <div className="flex-1 flex flex-col justify-start bg-slate-50 tracking-tight leading-snug">
          <Title as="h3" className="card-title">
            {body.title}
          </Title>
          <p className="px-4 py-2 sm:text-sm text-stone-700 leading-snug">
            {body.text}
          </p>
        </div>
        <footer
          className={label ? 'flex items-center justify-evenly' : 'px-4 '}
        >
          <LinkBtn {...link} />
          {label && <Button.Base {...rest}>{label}</Button.Base>}
        </footer>
      </div>
    </div>
  );
};

export default Mocktest;
