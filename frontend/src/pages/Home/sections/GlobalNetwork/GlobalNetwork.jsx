import { FaCheck } from "react-icons/fa";
import { networkCta, networkHighlights } from "@/data/globalNetwork.js";
import SectionTitle from "@/components/ui/SectionTitle.jsx";

export default function GlobalNetwork({ onOpenModal }) {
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

        {/* Network capabilities and CTA */}
        <div className="flex shrink-0 flex-col gap-4 sm:w-60">
          <ul className="space-y-2.5 text-sm text-gray-200">
            {networkHighlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <FaCheck
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-xs text-neon"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => onOpenModal("partner")}
            className="inline-flex items-center justify-center rounded-md bg-neon px-4 py-2.5 text-center text-xs font-semibold text-navy shadow-[0_0_20px_rgba(34,228,245,0.5)] transition hover:-translate-y-0.5 hover:shadow-[0_0_26px_rgba(34,228,245,0.7)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon"
          >
            {networkCta.label}
          </button>
        </div>
      </div>
    </section>
  );
}
