import { useMemo } from 'react';
import { Arrows } from '../Arrows';
import { Card } from '../card/Card';
import { Indicators } from '../Indicators';
import { Overlay } from '../../utils/Overlay';
import { useScroller } from '../../hooks/useScroller';
import { useViewportContext } from '../../contexts/viewport/useViewportContext';
// import styles from './Scroller.module.css';

export const Scroller = ({ cardList }) => {
  const {
    cardWidth,
    containerRef,
    indicators,
    slideHandler,
    isTransitioning,
    extendedCards,
    marginFix,
    gapOffset,
    scrollerMaxWidth,
  } = useScroller(cardList);
  const { isDesktop, isTouch } = useViewportContext();

  const cards = useMemo(
    () =>
      extendedCards.map((card, i) => (
        <Card key={i} card={card} cardWidth={cardWidth} />
      )),
    [extendedCards, cardWidth]
  );
  console.log(scrollerMaxWidth);

  return (
    <section
      className="relative overflow-x-hidden snap-x snap-mandatory overscroll-contain [scrollbar-width:none] w-full bg-blue-400"
      style={{ maxWidth: `${scrollerMaxWidth}` }}
    >
      <div
        className="flex w-full transition-transform duration-300 ease-in-out"
        style={{
          marginLeft: `${marginFix}px`, // negative value, e.g., -16
          gap: `${gapOffset}px`, // positive value, e.g., 24
        }}
        ref={containerRef}
      >
        {cards}
      </div>
      {/* Indicators */}
      {cardList && (
        <Indicators
          count={cardList.length}
          indicators={indicators}
          slideHandler={slideHandler} // Reused slideHandler
          disabled={isTransitioning}
        />
      )}

      {/* Navigation Arrows */}
      {(isDesktop || !isTouch) && (
        <Arrows
          options={['next', 'previous']}
          slideHandler={slideHandler} // Reused slideHandler
        />
      )}
    </section>
  );
};
