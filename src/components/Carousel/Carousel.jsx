import { Arrows, Indicators } from '@components';
import { useViewportContext } from '@contexts';
import { useSlider } from '@hooks';
import styles from './Carousel.module.css';

export const Carousel = ({ slideList }) => {
  const { isXLargeViewport, isTouch } = useViewportContext();
  const { slides, indicators, slideHandler, containerRef, isTransitioning } =
    useSlider(slideList);

  return (
    <section className="relative grid [grid-auto-columns:100%] [grid-auto-flow:column] min-h-[350px] mb-8 [scroll-snap-type:x_mandatory] [overscroll-behavior-inline:contain] overflow-x-scroll [scrollbar-width:none] scrollbar-hidden">
      <div
        ref={containerRef}
        className="flex w-full h-full transition-transform duration-300 ease-in-out"
      >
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
