import { SlideArrows, Indicators, Title } from '@components';
import { useScroller } from '@hooks';
import { useViewportContext } from '@contexts';

export const Scroller = ({ cards, cardType }) => {
  const {
    containerRef,
    indicators,
    slideHandler,
    isTransitioning,
    currentCards,
    marginFix,
    gapOffset,
  } = useScroller(cards, cardType);
  const { isWideViewport } = useViewportContext();

  return (
    <div className="relative w-full">
      {/* Side Arrows */}
      {isWideViewport && (
        <SlideArrows layout="scroller" onClick={slideHandler} />
      )}
      {/* Indicators */}
      {cards && (
        <Indicators
          count={cards.length}
          disabled={isTransitioning}
          indicators={indicators}
          slideHandler={slideHandler} // Reused slideHandler
          layout="scroller"
        />
      )}
      <div className="lg:max-w-screen-xl mx-auto pb-14 snap-x snap-mandatory overscroll-contain [scrollbar-width:none] overflow-x-hidden">
        <div
          className="relative flex w-full transition-transform duration-300 ease-in-out"
          style={{
            marginLeft: `${marginFix}px`, // negative value, e.g., -16
            gap: `${gapOffset}px`, // positive value, e.g., 24
          }}
          ref={containerRef}
        >
          {currentCards}
        </div>
      </div>
    </div>
  );
};
