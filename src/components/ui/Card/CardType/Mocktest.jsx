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
  const { buttons } = footer;
  // const { label, ...rest } = button;
  // console.log(buttons);
  console.log(card);

  return (
    <div className="rounded-2xl shadow-md bg-slate-50 w-full flex flex-col pb-4">
      <div className="flex flex-col h-full">
        <header className="w-full border-slate-100">
          <BlurImage
            className="inline-block w-full h-auto rounded-t-2xl"
            {...header.image}
          />
        </header>
        <div className="flex flex-col gap-4 h-full">
          <Title as="h3" className="card-title">
            {body.title}
          </Title>
          <p className="px-4 py-2 sm:text-sm text-stone-700 leading-snug">
            {body.text}
          </p>
        </div>
        <footer className="flex items-center gap-4 px-4">
          {/* <LinkBtn {...link} />
          {label && <Button.Root {...rest}>{label}</Button.Root>} */}
        </footer>
      </div>
    </div>
  );
};

export default Mocktest;
