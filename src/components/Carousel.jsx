import React from 'react';
// import { useNavigate } from 'react-router-dom';
import useCarousel from './hooks/useCarousel'; // Adjust the import path
import Picture from '../../components/Picture';
import Button from '../../components/Button';
// import { useTranslationContext } from '../contexts/hooks/useTranslationContext';
import { TfiAngleLeft, TfiAngleRight } from 'react-icons/tfi';

const Carousel = ({ elements }) => {
    // const { translate } = useTranslationContext();
  // Use the custom hook
  const {
    containerRef,
    leftArrowRef,
    rightArrowRef,
    translateX,
    slideHandler,
    slides,
  } = useCarousel(elements);

  return (
    <section className="carousel relative overflow-hidden">
      <div
        ref={containerRef}
        className="flex transition-transform"
        style={{ transform: `translateX(-${translateX}px)` }}
      >
        {slides}
      </div>

      <div
        ref={leftArrowRef}
        onClick={() => slideHandler('previous')}
        className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10"
      >
        <TfiAngleLeft />
      </div>

      <div
        ref={rightArrowRef}
        onClick={() => slideHandler('next')}
        className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10"
      >
        <TfiAngleRight />
      </div>
    </section>
  );
};

export default Carousel;
