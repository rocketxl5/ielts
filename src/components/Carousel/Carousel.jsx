import { useCarousel } from '../../hooks/useCarousel';
import { Button } from '../Button/Button';
import { ReactIconBtn } from '../Button/ReactIconBtn/ReactIconBtn';
import { TfiAngleLeft, TfiAngleRight } from 'react-icons/tfi';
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
      <div className="absolute bottom-8 left-0 right-0 flex gap-4 mx-auto w-fit z-10">
        {slideList &&
          slideList.map((_, i) => {
            return (
              <ReactIconBtn
                icon={{
                  type: 'indicator',
                  value: {
                    size: '1.5rem',
                    color: currentIndex === i + 1 ? '#0080c8' : '#e2e8f0',
                  },
                  variant: 'headerIconBtn',
                }}
                handleClick={() => slideHandler(parseInt(i))}
              />
            );
          })}
      </div>

      {/* Navigation Arrows on wide screen */}
      {!isMobile && (
        <>
          <Button
            className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md"
            aria-label="Previous slide"
            onClick={() => slideHandler('previous')}
          >
            <TfiAngleLeft />
          </Button>

          <Button
            className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md"
            aria-label="Next slide"
            onClick={() => slideHandler('next')}
          >
            <TfiAngleRight />
          </Button>
        </>
      )}
    </section>
  );
};
