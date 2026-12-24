import { useCallback, useEffect, useState } from "react";

export function useHeroSlider(totalSlides, intervalMs = 6000) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goToSlide = useCallback(
    (index) => {
      setActiveIndex((index + totalSlides) % totalSlides);
    },
    [totalSlides],
  );

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;

    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    const timer = window.setInterval(nextSlide, intervalMs);
    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides, intervalMs, activeIndex, nextSlide]);

  return {
    activeIndex,
    goToSlide,
    nextSlide,
    prevSlide,
    pause: () => setIsPaused(true),
    resume: () => setIsPaused(false),
  };
}
