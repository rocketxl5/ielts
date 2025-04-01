import { useState, useEffect, useMemo, useRef } from "react";
import { Slide } from '../components/slide/Slide';
import { useViewportContext } from "../contexts/hooks/useViewportContext";
import { useTouch } from "./useTouch"; // Import the useTouch hook

export const useSlider = (slideList) => {
  const containerRef = useRef(null);
  const intervalRef = useRef(null);
  const { isTouch } = useViewportContext();

  const extendedSlides = useMemo(() => {
    if (!slideList || slideList.length === 0) return [];
    return [
      slideList[slideList.length - 1], // Clone last slide at start
      ...slideList,
      slideList[0], // Clone first slide at end
    ];
  }, [slideList]);

  const [currentIndex, setCurrentIndex] = useState(1);
  const [translateX, setTranslateX] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);

  const updateTranslateX = (index, withTransition = true) => {
    if (containerRef.current) {
      containerRef.current.style.transition = withTransition
        ? "transform 300ms ease-in-out"
        : "none";
      setTranslateX(containerRef.current.clientWidth * index);
    }
  };

  const slideHandler = (slide) => {
    if(isTransitioning) return;
    
    setIsTransitioning(true);

    if (slide === "previous") {
      setCurrentIndex((prev) => prev - 1);
    } else if (slide === "next") {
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
    container.addEventListener("transitionend", handleTransitionEnd);

    return () => container.removeEventListener("transitionend", handleTransitionEnd);
  }, [currentIndex, extendedSlides.length]);

  // **Autoplay**
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (!isTransitioning) {
        slideHandler("next");
      }
    }, 5000);

    return () => clearInterval(intervalRef.current);
  }, [currentIndex, isTransitioning]);

  // **Touch Event Handling**
  const { handleTouchStart, handleTouchMove, handleTouchEnd } = useTouch({
    onSwipeLeft: () => slideHandler("next"),
    onSwipeRight: () => slideHandler("previous"),
    lockAxis: "x",
    threshold: 50,
  });

  useEffect(() => {
    if (!isTouch || !containerRef.current) return;

    const container = containerRef.current;
    container.addEventListener("touchstart", handleTouchStart);
    container.addEventListener("touchmove", handleTouchMove);
    container.addEventListener("touchend", handleTouchEnd);

    return () => {
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isTouch, handleTouchStart, handleTouchMove, handleTouchEnd]);

  const slides = useMemo(() => {
    return extendedSlides.map((slide, i) => <Slide key={i} slide={slide} />);
  }, [extendedSlides]);

  return {
    containerRef,
    currentIndex,
    translateX,
    slideHandler,
    slides,
    isTransitioning,
  };
};
