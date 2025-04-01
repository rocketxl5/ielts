import { useState, useEffect, useRef, useMemo } from 'react';
import { Slide } from '../components/slide/Slide';
import { useTouch } from './useTouch'; // Assuming useTouch is in the same folder

export const useSlider = (slideList) => {
  const containerRef = useRef(null);
  const { handleTouchStart, handleTouchMove, handleTouchEnd } = useTouch({
    onSwipeLeft: () => slideHandler('next'),
    onSwipeRight: () => slideHandler('previous'),
    lockAxis: 'x', // Lock to horizontal axis
    threshold: 50, // Swipe threshold
  });

  const [currentIndex, setCurrentIndex] = useState(1);
  const [translateX, setTranslateX] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);

  const extendedSlides = useMemo(() => {
    if (!slideList || slideList.length === 0) return [];
    return [
      slideList[slideList.length - 1], // Clone last slide at start
      ...slideList,
      slideList[0], // Clone first slide at end
    ];
  }, [slideList]);

  const updateTranslateX = (index, withTransition = true) => {
    if (containerRef.current) {
      containerRef.current.style.transition = withTransition
        ? 'transform 300ms ease-in-out'
        : 'none';
      setTranslateX(containerRef.current.clientWidth * index);
    }
  };

  const slideHandler = (slide) => {
    setIsTransitioning(true);

    if (slide === 'previous') {
      setCurrentIndex((prev) => prev - 1);
    } else if (slide === 'next') {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCurrentIndex(slide + 1);
    }
  };

  useEffect(() => {
    if (!containerRef.current) return;

    updateTranslateX(currentIndex, isTransitioning);

    const handleTransitionEnd = () => {
      setIsTransitioning(false);

      if (currentIndex === 0) {
        setTimeout(() => {
          setCurrentIndex(extendedSlides.length - 2);
          updateTranslateX(extendedSlides.length - 2, false);
        }, 50);
      } else if (currentIndex === extendedSlides.length - 1) {
        setTimeout(() => {
          setCurrentIndex(1);
          updateTranslateX(1, false);
        }, 50);
      }
    };

    const container = containerRef.current;
    container.addEventListener('transitionend', handleTransitionEnd);

    return () => {
      container.removeEventListener('transitionend', handleTransitionEnd);
    };
  }, [currentIndex, extendedSlides.length]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Add touch event listeners with passive: true for touchmove
    container.addEventListener('touchstart', handleTouchStart, {
      passive: true,
    });
    container.addEventListener('touchmove', handleTouchMove, { passive: true });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, [handleTouchStart, handleTouchMove, handleTouchEnd]);

  const slides = useMemo(() => {
    return extendedSlides.map((slide, i) => <Slide key={i} slide={slide} />);
  }, [extendedSlides]);

  return {
    containerRef,
    currentIndex,
    isTransitioning,
    translateX,
    slides,
    slideHandler,
  };
};
