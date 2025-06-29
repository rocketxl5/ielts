import { useState, useRef, useEffect, useMemo } from 'react';
import { useViewportContext } from '@contexts';
import { Card } from '@components';
import { capitalize } from '@utils';

const settings = {
  small: {
    visible: 1,
    space: 0.05,
    btnSize: 'base',
  },
  compact: {
    visible: 2,
    space: 0.005,
    btnSize: 'sm',
  },
  medium: {
    visible: 2,
    space: 0.01,
    btnSize: 'sm',
  },
  large: {
    visible: 3,
    space: 0.005,
    btnSize: 'sm',
  },
  xlarge: {
    visible: 4,
    space: 0.01,
    btnSize: 'sm',
  },
  xxlarge: {
    visible: 4,
    space: 0.01,
    btnSize: 'sm', // Optional if you support bigger buttons
  },
};

export const useScroller = (cardList, cardType) => {
  const containerRef = useRef(null);
  const touchStartRef = useRef(null);

  const [btnSize, setBtnSize] = useState('md'); // default
  const [cardWidth, setCardWidth] = useState(0);
  const [cloneCount, setCloneCount] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(null);
  const [indicators, setIndicators] = useState([]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [swipeDistance, setSwipeDistance] = useState(0);
  const [marginFix, setMarginFix] = useState(0);
  const [gapOffset, setGapOffset] = useState(0);
  const [scrollStep, setScrollStep] = useState(0);
  const { isTouch, size } = useViewportContext();

  // Infinite looping logic and slide handling
  const slideHandler = (slide) => {
    if (isTransitioning) return;

    if (slide === 'previous') {
      setIsTransitioning(true);
      setCurrentIndex((prev) => prev - 1);
    } else if (slide === 'next') {
      setIsTransitioning(true);
      setCurrentIndex((prev) => prev + 1);
    } else {
      const newIndex = slide + 1;
      if (newIndex === currentIndex) return; // Skip: already active

      setIsTransitioning(true);
      setCurrentIndex(newIndex);
    }
  };

  // Extended slides for infinite scroll effect
  const extendedCards = useMemo(() => {
    if (!cardList || cardList.length <= 1) return cardList;

    const headClones = cardList.slice(-cloneCount);
    const tailClones = cardList.slice(0, cloneCount);

    return [...headClones, ...cardList, ...tailClones];
  }, [cardList, cloneCount]);

  const updateTranslateX = (index, withTransition = true) => {
    if (containerRef.current) {
      containerRef.current.style.transition = withTransition
        ? 'transform 300ms ease-in-out'
        : 'none';
      containerRef.current.style.transform = `translateX(-${
        scrollStep * index
      }px)`;
    }
  };

  useEffect(() => {
    if (!containerRef.current) return;

    let active = settings[size] ?? settings.small;

    const { space, visible, btnSize: newBtnSize = 'md' } = active;
    const containerWidth = containerRef.current.clientWidth;

    const gap = space * containerWidth;
    const totalGapWidth = (visible - 1) * gap;
    const newCardWidth = (containerWidth - totalGapWidth - gap) / visible;

    setCloneCount(visible);
    setCardWidth(newCardWidth);
    setScrollStep(newCardWidth + gap);
    setMarginFix(gap / 2);
    setGapOffset(gap);
    setBtnSize(newBtnSize);
  }, [size]);

  useEffect;

  useEffect(() => {
    if (cloneCount != null && cardList?.length > 1) {
      setCurrentIndex(cloneCount); // Start at first real card
      const initialIndexes = Array.from({ length: cloneCount }, (_, i) => i);
      setIndicators(initialIndexes);
    }
  }, [cardList, cloneCount]);

  useEffect(() => {
    if (
      currentIndex == null ||
      !cardList ||
      cardList.length <= 1 ||
      cloneCount == null
    )
      return;

    const realStartIndex =
      (currentIndex - cloneCount + cardList.length) % cardList.length;

    const indexes = Array.from({ length: cloneCount }, (_, i) => {
      return (realStartIndex + i) % cardList.length;
    });

    setIndicators(indexes);
  }, [currentIndex, cardList, cloneCount]);

  // Handle transitions and infinite looping
  useEffect(() => {
    if (!containerRef.current) return;

    updateTranslateX(currentIndex, isTransitioning);
    const handleTransitionEnd = () => {
      setIsTransitioning(false);

      if (currentIndex === 0) {
        // Jump to the real content at the end
        setTimeout(() => {
          const lastRealIndex = extendedCards.length - cloneCount * 2;
          setCurrentIndex(lastRealIndex);
          updateTranslateX(lastRealIndex, false);
        }, 50);
      } else if (currentIndex === extendedCards.length - cloneCount) {
        // Jump back to the beginning
        setTimeout(() => {
          setCurrentIndex(cloneCount);
          updateTranslateX(cloneCount, false);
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
      if (!touchStartRef.current) return;
      const touch = e.touches[0];
      const deltaX = touch.clientX - touchStartRef.current.x;
      const deltaY = touch.clientY - touchStartRef.current.y;

      // Only act if horizontal swipe is dominant
      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        setSwipeDistance(deltaX);
        if (e.cancelable) e.preventDefault();

        // Add horizontal scroll containment
        if (e.cancelable) e.preventDefault();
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
  const currentCards = useMemo(() => {
    const CardComponent = Card[capitalize(cardType)];

    return extendedCards.map((card, i) => (
      <CardComponent
        key={i}
        card={card}
        btnSize={btnSize}
        cardWidth={cardWidth}
        isScrollable={true}
      />
    ));
  }, [extendedCards]);

  return {
    cardWidth,
    containerRef,
    indicators,
    slideHandler,
    isTransitioning,
    currentCards,
    marginFix,
    gapOffset,
  };
};
