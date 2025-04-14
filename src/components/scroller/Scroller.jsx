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

  console.log('is desktop', isDesktop);
  console.log('is touch', isTouch);

  const cards = useMemo(
    () =>
      extendedCards.map((card, i) => (
        <Card key={i} card={card} cardWidth={cardWidth} />
      )),
    [extendedCards, cardWidth]
  );
  console.log(scrollerMaxWidth);

  return (
    <section className="relative pt-4 pb-14 snap-x snap-mandatory overscroll-contain [scrollbar-width:none] overflow-x-hidden  bg-slate-100">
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
          disabled={isTransitioning}
          indicators={indicators}
          slideHandler={slideHandler} // Reused slideHandler
          variant="scroller"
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
