import { Arrows } from '../Arrows';
import { Indicators } from '../Indicators';
import { useScroller } from '../../hooks/useScroller';
import { useViewportContext } from '../../contexts/hooks/useViewportContext';
// import styles from './Scroller.module.css';

export const Scroller = ({ cardList }) => {
  const {
    containerRef,
    currentLogicalIndexes,
    slideHandler,
    isTransitioning,
    cards,
  } = useScroller(cardList);
  const { isDesktop, isTouch } = useViewportContext();
  console.log(currentLogicalIndexes);

  return (
    <section className="relative grid [grid-auto-columns:100%] [grid-auto-flow:column] snap-x snap-mandatory overscroll-contain overflow-x-hidden [scrollbar-width:none]">
      <div
        className="flex w-full h-full transition-transform duration-300 ease-in-out"
        ref={containerRef}
      >
        {cards}
      </div>

      {/* Indicators */}
      {cardList && (
        <Indicators
          count={cardList.length}
          // currentIndex={currentIndex}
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
