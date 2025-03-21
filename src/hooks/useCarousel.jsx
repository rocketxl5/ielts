import { useState, useEffect, useMemo, useRef } from 'react';

const useCarousel = (elements) => {
  const containerRef = useRef(null);
  const leftArrowRef = useRef(null);
  const rightArrowRef = useRef(null);
  const intervalRef = useRef(null);
  
  const [currentIndex, setCurrentIndex] = useState(1);
  const [translateX, setTranslateX] = useState(0);

  const slideHandler = (slide) => {
    containerRef.current.style.transitionDuration = '300ms';
    
    // Left arrow
    if (slide === 'previous') {
      if (currentIndex <= 1) {
        setTranslateX(0);
        setCurrentIndex(elements.length);
      } else {
        setTranslateX(containerRef.current.clientWidth * (currentIndex - 1));
        setCurrentIndex((prev) => prev - 1);
      }
    }
    // Right arrow
    else if (slide === 'next') {
      if (currentIndex >= elements.length) {
        setTranslateX(containerRef.current.clientWidth * (elements.length + 1));
        setCurrentIndex(1);
      } else {
        setTranslateX(containerRef.current.clientWidth * (currentIndex + 1));
        setCurrentIndex((prev) => prev + 1);
      }
    }
    // Indicator click
    else {
      setTranslateX(containerRef.current.clientWidth * (slide + 1));
      setCurrentIndex(slide + 1);
    }
  };

  useEffect(() => {
    intervalRef.currentIndex = setInterval(() => {
      slideHandler('next');
    }, 5000);

    return () => {
      if (intervalRef.currentIndex) {
        clearInterval(intervalRef.currentIndex);
      }
    };
  }, [currentIndex]);

  useEffect(() => {
    const transitionEnd = () => {
      if (currentIndex <= 1) {
        containerRef.current.style.transitionDuration = '0ms';
        setTranslateX(containerRef.current.clientWidth * currentIndex);
      }

      if (currentIndex >= elements.length) {
        containerRef.current.style.transitionDuration = '0ms';
        setTranslateX(containerRef.current.clientWidth * elements.length);
      }
    };

    document.addEventListener('transitionend', transitionEnd);

    return () => document.removeEventListener('transitionend', transitionEnd);
  }, [currentIndex, elements.length]);

  useEffect(() => {
    setTranslateX(containerRef.current.clientWidth * currentIndex);
  }, [currentIndex]);

  const slides = useMemo(() => {
    const items = elements.map((element, i) => {
      return (
        <div key={i} className="slide">
          {/* Add your picture and content rendering logic here */}
        </div>
      );
    });

    return [
      <div key={elements.length + 1} className="slide">
        {/* Your image or content for the first slide */}
      </div>,
      ...items,
      <div key={elements.length + 2} className="slide">
        {/* Your image or content for the last slide */}
      </div>,
    ];
  }, [elements]);

  return {
    containerRef,
    leftArrowRef,
    rightArrowRef,
    translateX,
    slideHandler,
    slides,
  };
};

export default useCarousel;
