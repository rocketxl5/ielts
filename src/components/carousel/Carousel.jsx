import { Arrows } from '../Arrows';
import { Button } from '../button/Button';
import { Indicators } from '../Indicators';
import { useViewportContext } from '../../contexts/hooks/useViewportContext';
import { useSlider } from '../../hooks/useSlider';
import styles from './Carousel.module.css';

export const Carousel = ({ slideList }) => {
  const { isTouch, isDesktop } = useViewportContext();
  const { slides, currentIndex, slideHandler, containerRef, isTransitioning } =
    useSlider(slideList);
  console.log(isTouch);

  return (
    <section className={styles.carousel}>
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
      {isDesktop && (
        <Arrows options={['next', 'previous']} slideHandler={slideHandler} />
      )}
    </section>
  );
};
