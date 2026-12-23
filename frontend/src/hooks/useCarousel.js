import { useRef, useState } from "react";

export function useCarousel(totalItems) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);

  const scrollToSlide = (index) => {
    const nextIndex = Math.max(0, Math.min(index, totalItems - 1));
    setActiveIndex(nextIndex);

    const track = trackRef.current;
    const targetCard = track?.children[nextIndex];
    if (track && targetCard) {
      track.scrollTo({
        left: targetCard.offsetLeft,
        behavior: "smooth",
      });
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return;

    const { scrollLeft } = track;
    let closestIndex = 0;
    let smallestDistance = Infinity;

    Array.from(track.children).forEach((child, index) => {
      const distance = Math.abs(child.offsetLeft - scrollLeft);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        closestIndex = index;
      }
    });

    if (closestIndex !== activeIndex) {
      setActiveIndex(closestIndex);
    }
  };

  return {
    activeIndex,
    trackRef,
    scrollToSlide,
    handleScroll,
    isAtStart: activeIndex === 0,
    isAtEnd: activeIndex === totalItems - 1,
  };
}
