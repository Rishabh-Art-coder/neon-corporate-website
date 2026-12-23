import { ctaBannerData } from "@/data/ctaBanner.js";

export default function CtaBanner() {
  return (
    <section
      id="get-started"
      className="relative overflow-hidden border-y border-neon/75 bg-gradient-to-b from-[#0b1b30] via-[#0c233a] to-[#0a1628] shadow-[inset_0_1px_22px_rgba(34,228,245,0.22),inset_0_-1px_22px_rgba(34,228,245,0.22)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-neon to-transparent"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-10 text-center sm:px-6 sm:py-12 lg:px-8">
        <h2 className="text-xl font-extrabold uppercase tracking-wide text-white sm:text-2xl lg:text-[28px]">
          {ctaBannerData.heading}
        </h2>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-3.5">
          {ctaBannerData.actions.map(({ label, href, primary }) => (
            <a
              key={label}
              href={href}
              className={
                primary
                  ? "inline-flex items-center justify-center rounded-md bg-neon px-5 py-2.5 text-sm font-semibold text-navy shadow-[0_0_22px_rgba(34,228,245,0.55)] transition hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(34,228,245,0.75)]"
                  : "inline-flex items-center justify-center rounded-md border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-gray-100 backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-neon/60 hover:bg-neon/10 hover:text-neon"
              }
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
