import { useCarousel } from '../../hooks/useCarousel';
import { Button } from '../Button/Button';
import { Indicators } from '../Indicators';
import { Arrows } from '../Arrows';
import { useViewportContext } from '../../contexts/hooks/useViewportContext';
import styles from './Carousel.module.css';

export const Carousel = ({ slideList }) => {
  const { isMobile } = useViewportContext();
  const {
    containerRef,
    currentIndex,
    translateX,
    slideHandler,
    slides,
    isTransitioning,
  } = useCarousel(slideList);

  return (
    <section className={styles.carousel} aria-roledescription="carousel">
      {/* Slide Container */}
      <div
        ref={containerRef}
        className="flex"
        style={{
          transform: `translateX(-${translateX}px)`,
          transition: isTransitioning ? 'transform 300ms ease-in-out' : 'none',
        }}
        aria-live="off"
      >
        {slides}
      </div>
      {/* Indicators */}
      {slideList && (
        <Indicators
          count={slideList.length}
          currentIndex={currentIndex}
          slideHandler={slideHandler}
        />
      )}
      {/* Navigation Arrows on wide screen */}
      {!isMobile && (
        <Arrows options={['next', 'previous']} slideHandler={slideHandler} />
      )}
    </section>
  );
};
