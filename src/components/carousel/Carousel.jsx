import { Arrows, Indicators } from '@components';
import { useViewportContext } from '@contexts';
import { useSlider } from '@hooks';
import styles from './Carousel.module.css';

export const Carousel = ({ slideList }) => {
  const { isXLargeViewport, isTouch } = useViewportContext();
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
      {isXLargeViewport && !isTouch && (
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
