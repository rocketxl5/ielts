import { useRef, useEffect, useState, useMemo } from "react";
import { Slide } from '@components';
import { useViewportContext } from '../contexts/viewport/useViewportContext';

export const useSlider = (slideList) => {
  // console.log(slideList);

  const containerRef = useRef(null);
  const intervalRef = useRef(null);
  const touchStartRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(1);
  const [indicators, setIndicators] = useState([0]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [swipeDistance, setSwipeDistance] = useState(0);
  const { isTouch } = useViewportContext();

  const slideHandler = (slide) => {
    console.log(slide);

    setIsTransitioning(true);

    if (slide === 'previous') {
      setCurrentSlide((prev) => prev - 1);
    } else if (slide === 'next') {
      setCurrentSlide((prev) => prev + 1);
    } else {
      setCurrentSlide(slide + 1);
    }
  };

  // Extended slides for infinite scroll effect
  const extendedSlides = useMemo(() => {
    if (!slideList || slideList.length <= 1) return slideList;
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
      containerRef.current.style.transform = `translateX(-${
        containerRef.current.clientWidth * index
      }px)`;
    }
  };

  useEffect(() => {
    const index = [currentSlide - 1];
    setIndicators(index);
  }, [currentSlide]);

  // Handle transitions and infinite looping
  useEffect(() => {
    if (!containerRef.current) return;

    updateTranslateX(currentSlide, isTransitioning);

    const handleTransitionEnd = () => {
      setIsTransitioning(false);
      if (currentSlide === 0) {
        setTimeout(() => {
          setCurrentSlide(extendedSlides.length - 2);
          updateTranslateX(extendedSlides.length - 2, false);
        }, 50);
      } else if (currentSlide === extendedSlides.length - 1) {
        setTimeout(() => {
          setCurrentSlide(1);
          updateTranslateX(1, false);
        }, 50);
      }
    };

    const container = containerRef.current;
    container.addEventListener('transitionend', handleTransitionEnd);

    return () =>
      container.removeEventListener('transitionend', handleTransitionEnd);
  }, [currentSlide, extendedSlides.length]);

  // Autoplay slide advancement every 5 seconds
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (!isTransitioning) {
        slideHandler('next');
      }
    }, 5000);

    return () => clearInterval(intervalRef.current);
  }, [currentSlide, isTransitioning]);

  // Touch handlers for horizontal swipe
  useEffect(() => {
    if (!isTouch || !containerRef.current) return;

    const handleTouchStart = (e) => {
      const touch = e.touches[0];
      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    };

    const handleTouchMove = (e) => {
      if (!touchStartRef.current) return;
      const touch = e.touches[0];
      const deltaX = touch.clientX - touchStartRef.current.x;
      const deltaY = touch.clientY - touchStartRef.current.y;

      // Only act if horizontal swipe is dominant
      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        setSwipeDistance(deltaX);
        if (e.cancelable) e.preventDefault();

        // Add horizontal scroll containment
        containerRef.current?.style.setProperty('touch-action', 'pan-x');
        document.body.style.overflowY = 'hidden'; // Prevent vertical scrolling
      }
    };

    const handleTouchEnd = () => {
      if (swipeDistance > 50) {
        slideHandler('previous');
      } else if (swipeDistance < -50) {
        slideHandler('next');
      }
      setSwipeDistance(0);
      touchStartRef.current = null;

      // Cleanup styles after swipe ends
      containerRef.current?.style.removeProperty('touch-action');
      document.body.style.overflowY = 'auto';
    };

    const container = containerRef.current;

    container.addEventListener('touchstart', handleTouchStart, {
      passive: true,
    });
    container.addEventListener('touchmove', handleTouchMove, {
      passive: false,
    });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
      document.body.style.overflowY = 'auto'; // Ensure it's reset on unmount
    };
  }, [isTouch, swipeDistance]);

  // Render the slides
  const slides = useMemo(() => {
    // console.log(extendedSlides);

    return extendedSlides.map((slide, i) => <Slide key={i} slide={slide} />);
  }, [extendedSlides]);

  return {
    containerRef,
    indicators,
    slideHandler,
    slides,
    isTransitioning,
  };
};
