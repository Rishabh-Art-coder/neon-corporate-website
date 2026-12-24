import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { heroSlides } from "@/data/heroSlides.js";
import { useHeroSlider } from "@/hooks/useHeroSlider.js";

export default function Hero({ onOpenModal }) {
  const { activeIndex, goToSlide, nextSlide, prevSlide, pause, resume } =
    useHeroSlider(heroSlides.length);

  const currentSlide = heroSlides[activeIndex];

  return (
    <section
      id="home"
      aria-label="Global trade highlights"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocusCapture={pause}
      onBlurCapture={resume}
      className="relative overflow-hidden bg-navy"
    >
      {/* Crossfading background slides */}
      {heroSlides.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 bg-cover bg-right transition-all duration-1000 ease-out ${
              isActive ? "scale-100 opacity-100" : "scale-105 opacity-0"
            }`}
            style={{ backgroundImage: `url('${slide.image}')` }}
          />
        );
      })}

      {/* Dark overlays for crisp headline contrast */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/20" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-navy to-transparent" />

      {/* Content */}
      <div className="container-shell relative pt-20 pb-28 lg:pt-28 lg:pb-36">
        <div className="max-w-xl">
          <span className="inline-block rounded-md border border-neon/50 bg-neon/10 px-3 py-1 text-sm font-semibold text-neon">
            {currentSlide.badge}
          </span>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            {currentSlide.headline}
            <span className="block text-neon drop-shadow-[0_0_12px_rgba(34,228,245,0.5)]">
              {currentSlide.accent}
            </span>
          </h1>

          <p className="mt-4 min-h-[3.5rem] text-base text-gray-300 sm:text-lg">
            {currentSlide.description}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => onOpenModal("quote")}
              className="rounded-md bg-neon px-6 py-3 text-center font-semibold text-navy shadow-lg shadow-neon/40 transition hover:-translate-y-0.5 hover:shadow-neon/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon"
            >
              Request Trade Quote
            </button>
            <button
              type="button"
              onClick={() => onOpenModal("partner")}
              className="rounded-md border border-white/30 px-6 py-3 text-center font-semibold transition hover:border-neon hover:text-neon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon"
            >
              Become a Partner
            </button>
          </div>
        </div>

        {/* Slide controls (kept clear of TrackingForm overlap) */}
        <div className="mt-8 flex items-center justify-between gap-4 sm:justify-start lg:absolute lg:right-10 lg:bottom-20 lg:mt-0">
          <div
            role="tablist"
            aria-label="Hero slides"
            className="flex items-center gap-2"
          >
            {heroSlides.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show slide ${index + 1}: ${slide.badge}`}
                  onClick={() => goToSlide(index)}
                  className={`h-2 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon ${
                    isActive
                      ? "w-7 bg-neon shadow-[0_0_10px_rgba(34,228,245,0.75)]"
                      : "w-2 bg-white/35 hover:bg-white/65"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous hero slide"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-navy/60 text-white backdrop-blur transition hover:border-neon hover:text-neon focus-visible:outline-2 focus-visible:outline-neon"
            >
              <FiChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next hero slide"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-navy/60 text-white backdrop-blur transition hover:border-neon hover:text-neon focus-visible:outline-2 focus-visible:outline-neon"
            >
              <FiChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
