import { useRef, useState } from "react";

export const useTouch = ({ onSwipeLeft, onSwipeRight, lockAxis = "x", threshold = 50 }) => {
  const touchStartRef = useRef(null);
  const [swipeDistance, setSwipeDistance] = useState(0);

  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  //   const handleTouchMove = (e) => {
  //     if (!touchStartRef.current) return;
  //     const touch = e.touches[0];
  //     const deltaX = touch.clientX - touchStartRef.current.x;
  //     const deltaY = touch.clientY - touchStartRef.current.y;

  //     if (lockAxis === "x" && Math.abs(deltaX) > Math.abs(deltaY)) {
  //       setSwipeDistance(deltaX);
  //     } else if (lockAxis === "y" && Math.abs(deltaY) > Math.abs(deltaX)) {
  //       setSwipeDistance(deltaY);
  //     }
  //   };

  const handleTouchMove = (e) => {
    if (!touchStartRef.current) return;
    const touch = e.touches[0];
    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;

    if (lockAxis === 'x' && Math.abs(deltaX) > Math.abs(deltaY)) {
      e.preventDefault(); // Prevent vertical scrolling
      setSwipeDistance(deltaX);
    } else if (lockAxis === 'y' && Math.abs(deltaY) > Math.abs(deltaX)) {
      setSwipeDistance(deltaY);
    }
  };

  const handleTouchEnd = () => {
    if (Math.abs(swipeDistance) > threshold) {
      if (swipeDistance > 0) {
        onSwipeRight && onSwipeRight(); // Trigger previous slide
      } else {
        onSwipeLeft && onSwipeLeft(); // Trigger next slide
      }
    }

    // Reset values
    setSwipeDistance(0);
    touchStartRef.current = null;
  };

  return {
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
  };
};
