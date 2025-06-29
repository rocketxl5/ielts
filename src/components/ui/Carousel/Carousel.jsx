import { Button, Icon, Indicators } from '@components';
import { useViewportContext } from '@contexts';
import { useSlider } from '@hooks';
import styles from './Carousel.module.css';

const sideBtns = [
  { type: 'next', className: 'right-4' },
  { type: 'previous', className: 'left-4' },
];

export const Carousel = ({ slideList }) => {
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
          variant="carousel"
        />
      )}
      {/* Navigation Arrow on wide screen */}
      {isWideViewport &&
        sideBtns.map((btn, i) => {
          const { type, className } = btn;
          return (
            <Button.Root
              key={i}
              className={`bg-slate-50/20 ${className}`}
              size="sm"
              variant="arrow"
              onClick={() => slideHandler(type)}
            >
              {
                <Icon.Lucide
                  type={type}
                  className={`${type === 'next' ? 'translate-x-0.5' : '-translate-x-0.5'}`}
                  size="full"
                  variant="dark"
                />
              }
            </Button.Root>
          );
        })}
    </section>
  );
};
