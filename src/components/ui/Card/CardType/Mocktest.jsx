import { Button, BlurImage, LinkBtn, Title } from '@components';
import { useViewportContext } from '@contexts';

const Mocktest = ({ card, cardWidth, isScrollable = false }) => {
  const { isSmallViewport } = useViewportContext();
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

  const { buttons, image, text, title } = card;
  return (
    <div className="rounded-2xl shadow-md bg-slate-50 w-full flex flex-col pb-4">
      <div className="flex flex-col h-full">
        <header className="w-full border-slate-100">
          <BlurImage
            className="inline-block w-full h-auto rounded-t-2xl"
            {...image}
          />
        </header>
        <div className="flex flex-col gap-4 h-full">
          <Title as="h3" className="card-title">
            {title}
          </Title>
          <p className="px-4 py-2 sm:text-sm text-stone-700 leading-snug">
            {text}
          </p>
        </div>
        <footer className="flex items-center gap-4 px-4">
          {buttons.map((button, i) => {
            const { label, ...rest } = button;
            return (
              <Button.Root
                key={i}
                {...rest}
                size={isSmallViewport ? 'base' : 'sm'}
              >
                {label}
              </Button.Root>
            );
          })}
        </footer>
      </div>
    </div>
  );
};

export default Mocktest;
