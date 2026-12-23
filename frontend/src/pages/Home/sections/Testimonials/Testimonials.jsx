import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { testimonials, testimonialsNote } from "@/data/testimonials.js";
import { useCarousel } from "@/hooks/useCarousel.js";
import SectionTitle from "@/components/ui/SectionTitle.jsx";
import TestimonialCard from "./TestimonialCard.jsx";

export default function Testimonials() {
  const {
    activeIndex,
    trackRef,
    scrollToSlide,
    handleScroll,
    isAtStart,
    isAtEnd,
  } = useCarousel(testimonials.length);

  return (
    <section id="testimonials" className="flex min-w-0 flex-col">
      <SectionTitle title="Trusted by Businesses Worldwide" />
      <p className="mt-2 text-xs text-gray-400">{testimonialsNote}</p>

      <div className="relative mt-4 flex-1">
        {/* Scrollable cards viewport */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 pr-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="w-[84%] shrink-0 snap-start sm:w-[46%]"
            >
              <TestimonialCard {...item} />
            </div>
          ))}
        </div>

        {/* Soft edge fade on right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-navy via-navy/50 to-transparent"
        />

        {/* Previous button */}
        <button
          type="button"
          onClick={() => scrollToSlide(activeIndex - 1)}
          disabled={isAtStart}
          aria-label="Previous testimonial"
          className="absolute top-1/2 left-2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-card/90 text-white shadow-lg backdrop-blur transition hover:border-neon/60 hover:text-neon focus-visible:outline-2 focus-visible:outline-neon disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-white/15 disabled:hover:text-white"
        >
          <FiChevronLeft aria-hidden="true" className="text-base" />
        </button>

        {/* Next button */}
        <button
          type="button"
          onClick={() => scrollToSlide(activeIndex + 1)}
          disabled={isAtEnd}
          aria-label="Next testimonial"
          className="absolute top-1/2 right-1 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-card/90 text-white shadow-lg backdrop-blur transition hover:border-neon/60 hover:text-neon focus-visible:outline-2 focus-visible:outline-neon disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-white/15 disabled:hover:text-white"
        >
          <FiChevronRight aria-hidden="true" className="text-base" />
        </button>
      </div>

      {/* Pagination dots */}
      <div
        className="mt-4 flex items-center justify-center gap-2"
        role="tablist"
        aria-label="Testimonial slides"
      >
        {testimonials.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`View testimonial ${index + 1}`}
              onClick={() => scrollToSlide(index)}
              className={`h-2 w-2 rounded-full transition ${
                isActive
                  ? "bg-neon shadow-[0_0_8px_rgba(34,228,245,0.75)]"
                  : "bg-white/25 hover:bg-white/50"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
