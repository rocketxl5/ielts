import { Arrows } from '../Arrows';
import { Button } from '../button/Button';
import { Indicators } from '../Indicators';
import { useViewportContext } from '../../contexts/viewport/useViewportContext';
import { useSlider } from '../../hooks/useSlider';
import styles from './Carousel.module.css';

export const Carousel = ({ slideList }) => {
  const { isDesktop, isTouch } = useViewportContext();
  const { slides, indicators, slideHandler, containerRef, isTransitioning } =
    useSlider(slideList);

  return (
    <section className={styles.carousel}>
      <div ref={containerRef} className={styles.slider}>
        {slides}
      </div>

      {/* Indicators */}
      {slideList && (
        <Indicators
          count={slideList.length}
          disabled={isTransitioning}
          indicators={indicators}
          slideHandler={slideHandler}
          variant="carousel"
        />
      )}
      {/* Navigation Arrows on wide screen */}
      {isDesktop && !isTouch && (
        <Arrows
          options={[
            { type: 'next', className: 'right-4' },
            { type: 'previous', className: 'left-4' },
          ]}
          slideHandler={slideHandler}
        />
      )}
    </section>
  );
};
