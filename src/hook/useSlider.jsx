import { useState, useEffect } from 'react';

export const useSlider = (slideList) => {
  const [slides, setSlides] = useState(null);

  useEffect(() => {
    if (slideList) {
      setSlides(slideList);
    }
  }, [slideList]);
  //   const [currentSlide, setCurrentSlide] = useState(0);
  //   const [isSliding, setIsSliding] = useState(false);

  return { slides };
};
