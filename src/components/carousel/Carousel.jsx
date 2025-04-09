import { Arrows } from '../Arrows';
import { Button } from '../button/Button';
import { Indicators } from '../Indicators';
import { useViewportContext } from '../../contexts/hooks/useViewportContext';
import { useSlider } from '../../hooks/useSlider';
import styles from './Carousel.module.css';

export const Carousel = ({ slideList, variant = 'hero' }) => {
  const { isMobile } = useViewportContext();
  const { slides, currentIndex, slideHandler, containerRef, isTransitioning } =
    useSlider(slideList);

  return (
    <section className={styles[variant]}>
      {/* Slide Container */}
      <div ref={containerRef} className={styles.slider}>
        {slides}
      </div>
      {/* Indicators */}
      {slideList && (
        <Indicators
          count={slideList.length}
          currentIndex={currentIndex}
          slideHandler={slideHandler}
          disabled={isTransitioning}
        />
      )}
      {/* Navigation Arrows on wide screen */}
      {!isMobile && (
        <Arrows options={['next', 'previous']} slideHandler={slideHandler} />
      )}
    </section>
  );
};