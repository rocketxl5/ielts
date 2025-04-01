import { Arrows } from '../Arrows';
import { Button } from '../button/Button';
import { Indicators } from '../Indicators';
import { useViewportContext } from '../../contexts/hooks/useViewportContext';
import { useSlider } from '../../hooks/useSlider';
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
  } = useSlider(slideList);

  return (
    <section className={styles.carousel} aria-roledescription="carousel">
      {/* Slide Container */}
      <div
        ref={containerRef}
        className="flex transition-transform ease-in-out duration-300"
        style={{
          transform: `translateX(-${translateX}px)`,
          transition: isTransitioning ? 'transform 300ms ease-in-out' : 'none',
        }}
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
