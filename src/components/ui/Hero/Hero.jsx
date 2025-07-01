import { Indicators, SlideArrows } from '@components';
import { useViewportContext } from '@contexts';
import { useSlider } from '@hooks';
import styles from './Hero.module.css';

export const Hero = ({ slideList }) => {
  const { isWideViewport } = useViewportContext();
  const { slides, indicators, slideHandler, containerRef, isTransitioning } =
    useSlider(slideList);

  return (
    <section className="relative grid [grid-auto-columns:100%] [grid-auto-flow:column] min-h-[350px] mb-8 [scroll-snap-type:x_mandatory] [overscroll-behavior-inline:contain] overflow-x-hidden [scrollbar-width:none] scrollbar-hidden">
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
          layout="carousel"
        />
      )}
      {/* Navigation Arrow on wide screen */}
      {isWideViewport && <SlideArrows layout="hero" onClick={slideHandler} />}
    </section>
  );
};
