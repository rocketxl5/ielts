import { useRef, useEffect, useState, useMemo } from "react";
import { Slide } from "../components/slide/Slide";
import { useViewportContext } from "../contexts/hooks/useViewportContext";

export const useSlider = (slideList) => {
  const containerRef = useRef(null);
  const intervalRef = useRef(null);
  const { isTouch } = useViewportContext();

  // Create extended slides array for infinite scroll effect
  const extendedSlides = useMemo(() => {
    if (!slideList || slideList.length === 0) return [];
    return [
      slideList[slideList.length - 1], // Clone last slide at start
      ...slideList,
      slideList[0], // Clone first slide at end
    ];
  }, [slideList]);

  const [currentIndex, setCurrentIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [swipeDistance, setSwipeDistance] = useState(0);
  const touchStartRef = useRef(null);

  // Updates transform of container to match current index
  const updateTranslateX = (index, withTransition = true) => {
    if (containerRef.current) {
      containerRef.current.style.transition = withTransition
        ? "transform 300ms ease-in-out"
        : "none";
      containerRef.current.style.transform = `translateX(-${
        containerRef.current.clientWidth * index
      }px)`;
    }
  };

  // Changes current index based on slide direction or number
  const slideHandler = (slide) => {
    setIsTransitioning(true);
    if (slide === "previous") {
      setCurrentIndex((prev) => prev - 1);
    } else if (slide === "next") {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCurrentIndex(slide + 1);
    }
  };

  // Handle transitions and loop back when reaching clones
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
    container.addEventListener("transitionend", handleTransitionEnd);

    return () => container.removeEventListener("transitionend", handleTransitionEnd);
  }, [currentIndex, extendedSlides.length]);

  // Autoplay logic to move to next slide every 5 seconds
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (!isTransitioning) {
        slideHandler("next");
      }
    }, 5000);

    return () => clearInterval(intervalRef.current);
  }, [currentIndex, isTransitioning]);

  // Touch event logic for touch-based navigation on mobile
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

      // Detect horizontal swipe and prevent vertical scrolling
      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        setSwipeDistance(deltaX);
        if (e.cancelable) e.preventDefault();
        containerRef.current?.style.setProperty("touch-action", "pan-x");
      }
    };

    const handleTouchEnd = () => {
      // Trigger slide change based on swipe threshold
      if (swipeDistance > 50) {
        slideHandler("previous");
      } else if (swipeDistance < -50) {
        slideHandler("next");
      }

      // Reset touch tracking and remove touch-action style
      setSwipeDistance(0);
      touchStartRef.current = null;
      containerRef.current?.style.removeProperty("touch-action");
    };

    const container = containerRef.current;
    container.addEventListener("touchstart", handleTouchStart, { passive: true });
    container.addEventListener("touchmove", handleTouchMove, { passive: false });
    container.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isTouch, swipeDistance]);

  // Generate Slide components from extended slide list
  const slides = useMemo(() => {
    return extendedSlides.map((slide, i) => <Slide key={i} slide={slide} />);
  }, [extendedSlides]);

  return {
    containerRef,
    currentIndex,
    slideHandler,
    slides,
    isTransitioning,
  };
};