import { Arrows, Indicators, Title } from '@components';
import { useScroller } from '@hooks';
import { useViewportContext } from '@contexts';
// import styles from './Scroller.module.css';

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
  const { isXLargeViewport, isTouch } = useViewportContext();

  return (
    <section className="relative w-full max-w-[1024px] h-auto mx-auto mb-8 lg:mb-12">
      <Title as="h2" className="section-title__center--dark">
        {title}
      </Title>
      {/* Desktop Navigation Arrows */}
      {isXLargeViewport && !isTouch && (
        <Arrows
          options={[
            { type: 'next', className: 'right-0' },
            { type: 'previous', className: 'left-0' },
          ]}
          slideHandler={slideHandler}
        />
      )}
      <div className="relative max-w-full lg:max-w-[960px] mx-auto pb-14 snap-x snap-mandatory overscroll-contain [scrollbar-width:none] overflow-x-hidden">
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
