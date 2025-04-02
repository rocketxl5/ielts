import { useState, useRef } from 'react';
import { Slide } from '../components/slide/Slide';

export const useSlider = (slideList) => {
  const sliderRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  console.log(slideList && slideList);

  const slideHandler = (slide) => {
    if (slide === 'previous') {
      setCurrentIndex((prev) => prev - 1);
    } else if (slide === 'next') {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // slide is number
      setCurrentIndex(slide + 1);
    }
  };

  return { currentIndex, sliderRef, slideHandler };
};
