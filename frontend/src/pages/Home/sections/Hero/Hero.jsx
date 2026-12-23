export default function Hero({ onOpenModal }) {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-right"
        style={{ backgroundImage: "url('/images/hero.jpg')" }}
      />
      {/* Dark overlay taaki text saaf dikhe */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/20" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy to-transparent" />

      {/* Content */}
      <div className="container-shell relative pt-20 pb-24 lg:pt-28 lg:pb-32">
        <div className="max-w-xl">
          <span className="inline-block rounded-md border border-neon/50 bg-neon/10 px-3 py-1 text-sm font-semibold text-neon">
            NEON CORPORATE GROUP
          </span>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            GLOBAL TRADE &amp; LOGISTICS
            <span className="block text-neon drop-shadow-[0_0_12px_rgba(34,228,245,0.5)]">
              WITHOUT BORDERS
            </span>
          </h1>

          <p className="mt-4 text-base text-gray-300 sm:text-lg">
            Comprehensive International Freight, Verified Global Sourcing &amp;
            End-to-End Supply Chain Management.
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
      </div>
    </section>
  );
}
