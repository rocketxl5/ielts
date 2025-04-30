import { Arrows } from '../Arrows';
import { Card } from '../card/Card';
import { Indicators } from '../Indicators';
import { Overlay } from '../../utils/Overlay';
import { useScroller } from '../../hooks/useScroller';
import { useViewportContext } from '../../contexts/viewport/useViewportContext';
// import styles from './Scroller.module.css';

export const Scroller = ({ cardList }) => {
  const {
    containerRef,
    indicators,
    slideHandler,
    isTransitioning,
    cards,
    marginFix,
    gapOffset,
  } = useScroller(cardList);
  const { isDesktop, isTouch } = useViewportContext();

  return (
    <section className="relative w-full max-w-[1024px] mx-auto h-auto">
      {/* Desktop Navigation Arrows */}
      {isDesktop && !isTouch && (
        <Arrows
          options={[
            { type: 'next', className: 'right-0' },
            { type: 'previous', className: 'left-0' },
          ]}
          slideHandler={slideHandler}
        />
      )}
      <div className="relative max-w-full lg:max-w-[960px] mx-auto pt-4 pb-14 snap-x snap-mandatory overscroll-contain [scrollbar-width:none] overflow-x-hidden">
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
      </div>
    </section>
  );
};
