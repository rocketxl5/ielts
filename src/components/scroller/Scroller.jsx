import { useMemo } from 'react';
import { Card } from '../card/Card';
import { Arrows } from '../Arrows';
import { Indicators } from '../Indicators';
import { useScroller } from '../../hooks/useScroller';
import { useViewportContext } from '../../contexts/hooks/useViewportContext';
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
  } = useScroller(cardList);
  const { isDesktop, isTouch } = useViewportContext();

  const cards = useMemo(
    () =>
      extendedCards.map((card, i) => (
        <Card key={i} card={card} cardWidth={cardWidth} />
      )),
    [extendedCards]
  );

  return (
    <section className="relative overflow-x-hidden snap-x snap-mandatory overscroll-contain [scrollbar-width:none]">
      <div
        className="flex transition-transform duration-300 ease-in-out"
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
