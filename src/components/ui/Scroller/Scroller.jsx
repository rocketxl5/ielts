import { Button, Icon, Indicators, Title } from '@components';
import { useScroller } from '@hooks';
import { useViewportContext } from '@contexts';

const sideBtns = [
  { type: 'next', className: 'right-[-3.5rem]' },
  { type: 'previous', className: 'left-[-3.5rem]' },
];

export const Scroller = ({ title, type, cards }) => {
  const {
    containerRef,
    indicators,
    slideHandler,
    isTransitioning,
    currentCards,
    marginFix,
    gapOffset,
  } = useScroller(cards, type);
  const { isWideViewport } = useViewportContext();

  return (
    <section className="relative w-full h-auto mx-auto mb-8 lg:mb-12">
      <Title as="h2" className="title-lg__center--dark mb-8">
        {title}
      </Title>
      {/* Desktop Navigation Arrow */}
      {isWideViewport &&
        sideBtns.map((btn, i) => {
          const { type, className } = btn;
          return (
            <Button.Root
              key={i}
              className={`bg-slate-300/20 ${className}`}
              size="sm"
              variant="arrow"
              onClick={() => slideHandler(type)}
            >
              {
                <Icon.Lucide
                  type={type}
                  className={`${type === 'next' ? 'translate-x-0.5' : '-translate-x-0.5'}`}
                  size="full"
                  variant="dark"
                />
              }
            </Button.Root>
          );
        })}
      <div className="relative max-w-full lg:max-w-screen-xl mx-auto pb-14 snap-x snap-mandatory overscroll-contain [scrollbar-width:none] overflow-x-hidden">
        {/* Indicators */}
        {cards && (
          <Indicators
            count={cards.length}
            disabled={isTransitioning}
            indicators={indicators}
            slideHandler={slideHandler} // Reused slideHandler
            variant="scroller"
          />
        )}
        <div
          className="flex w-full transition-transform duration-300 ease-in-out"
          style={{
            marginLeft: `${marginFix}px`, // negative value, e.g., -16
            gap: `${gapOffset}px`, // positive value, e.g., 24
          }}
          ref={containerRef}
        >
          {currentCards}
        </div>
      </div>
    </section>
  );
};
