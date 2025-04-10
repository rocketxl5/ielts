import { useState, useRef, useEffect, useMemo } from 'react';
import { Card } from '../components/card/Card';
import { useViewportContext } from '../contexts/hooks/useViewportContext';

export const useScroller = (cardList) => {
  const containerRef = useRef(null);
  const touchStartRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(1);
  const [swipeDistance, setSwipeDistance] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [cardWidth, setCardWidth] = useState(0);
  const { isTouch, isPhone, isTablet, isDesktop, viewportWidth } =
    useViewportContext();

  // Infinite looping logic and slide handling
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

  // Extended slides for infinite scroll effect
  const extendedCards = useMemo(() => {
    if (!cardList || cardList.length <= 1) return cardList;
    return [
      cardList[cardList.length - 1], // Clone last slide at start
      ...cardList,
      cardList[0], // Clone first slide at end
    ];
  }, [cardList]);

  const updateTranslateX = (index, withTransition = true) => {
    if (containerRef.current) {
      containerRef.current.style.transition = withTransition
        ? 'transform 300ms ease-in-out'
        : 'none';
      containerRef.current.style.transform = `translateX(-${
        cardWidth * index
      }px)`;
    }
  };

  useEffect(() => {
    if (containerRef.current) {
      if (isPhone) {
        setCardWidth(containerRef.current.clientWidth); // 100% width
      } else if (isTablet) {
        setCardWidth(containerRef.current.clientWidth / 2); // sm:w-1/2
      } else if (isDesktop) {
        setCardWidth(containerRef.current.clientWidth / 3); // lg:w-1/3
      }
    }
  }, [isPhone, isTablet, isDesktop, viewportWidth]);

  // Handle transitions and infinite looping
  useEffect(() => {
    if (!containerRef.current) return;

    updateTranslateX(currentIndex, isTransitioning);

    const handleTransitionEnd = () => {
      setIsTransitioning(false);
      if (currentIndex === 0) {
        setTimeout(() => {
          setCurrentIndex(extendedCards.length - 2);
          updateTranslateX(extendedCards.length - 2, false);
        }, 50);
      } else if (currentIndex === extendedCards.length - 1) {
        setTimeout(() => {
          setCurrentIndex(1);
          updateTranslateX(1, false);
        }, 50);
      }
    };

    const container = containerRef.current;
    container.addEventListener('transitionend', handleTransitionEnd);

    return () =>
      container.removeEventListener('transitionend', handleTransitionEnd);
  }, [currentIndex, extendedCards.length]);

  // Touch handlers for horizontal swipe
  useEffect(() => {
    if (!isTouch || !containerRef.current) return;

    const handleTouchStart = (e) => {
      const touch = e.touches[0];
      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    };

    const handleTouchMove = (e) => {
      console.log(swipeDistance);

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

  // Memoized rendering of cards to optimize re-renders
  const cards = useMemo(() => {
    return extendedCards.map((card, i) => <Card key={i} card={card} />);
  }, [extendedCards]);

  return {
    cardWidth,
    containerRef,
    currentIndex,
    slideHandler,
    isTransitioning,
    cards,
  };
};
