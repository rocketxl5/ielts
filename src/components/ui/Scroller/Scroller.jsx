import { Button, Icon, Indicators, Title } from '@components';
import { useScroller } from '@hooks';
import { useViewportContext } from '@contexts';

const sideBtns = [
  { type: 'next', className: 'right-[-3.5rem]' },
  { type: 'previous', className: 'left-[-3.5rem]' },
];

export const Scroller = ({ type, cards }) => {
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

  console.log(isWideViewport);

  return (
    <>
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
        {isWideViewport &&
          sideBtns.map((btn, i) => {
            const { type, className } = btn;
            console.log(className);

            return (
              <Button.Base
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
              </Button.Base>
            );
          })}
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
    </>
  );
};
