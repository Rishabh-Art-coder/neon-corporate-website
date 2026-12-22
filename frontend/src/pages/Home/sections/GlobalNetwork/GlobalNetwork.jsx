import {
  networkCta,
  networkHighlight,
  networkStats,
} from "@/data/globalNetwork.js";
import SectionTitle from "@/components/ui/SectionTitle.jsx";

export default function GlobalNetwork() {
  return (
    <section id="network" className="flex flex-col">
      <SectionTitle title="Global Buyers & Suppliers" />

      <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        {/* World map visual */}
        <div className="relative min-w-0 flex-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-neon/5 blur-2xl"
          />
          <img
            src="/images/world-map.png"
            alt="Global trade network map connecting buyers and suppliers worldwide"
            className="relative w-full object-contain mix-blend-lighten [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)]"
          />
        </div>

        {/* Network stats and CTA */}
        <div className="flex shrink-0 flex-col gap-4 sm:w-44">
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-1 sm:gap-3">
            {networkStats.map(({ value, label }) => (
              <div key={label} className="flex flex-col">
                <dt className="text-xs text-gray-300">{label}</dt>
                <dd className="order-first text-2xl font-bold leading-tight text-neon drop-shadow-[0_0_10px_rgba(34,228,245,0.45)] sm:text-3xl">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <p className="text-xs font-medium text-gray-200">
            {networkHighlight}
          </p>

          <a
            href={networkCta.href}
            className="inline-flex items-center justify-center rounded-md bg-neon px-4 py-2.5 text-center text-xs font-semibold text-navy shadow-[0_0_20px_rgba(34,228,245,0.5)] transition hover:-translate-y-0.5 hover:shadow-[0_0_26px_rgba(34,228,245,0.7)]"
          >
            {networkCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
