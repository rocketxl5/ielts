import { useCarousel } from '../../hooks/useCarousel';
import { Button } from '../Button/Button';
import { TfiAngleLeft, TfiAngleRight } from 'react-icons/tfi';
import styles from './Carousel.module.css';

export const Carousel = ({ slidesData }) => {
  const { containerRef, translateX, slideHandler, slides, isTransitioning } =
    useCarousel(slidesData);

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

      {/* Navigation Arrows */}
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
    </section>
  );
};
