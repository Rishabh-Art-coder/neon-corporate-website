import { FiArrowRight } from "react-icons/fi";
import { supplyChainSteps } from "@/data/supplyChain.js";
import SectionTitle from "@/components/ui/SectionTitle.jsx";

export default function SupplyChain() {
  return (
    <section
      id="supply-chain"
      className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 lg:px-8"
    >
      <SectionTitle title="End-to-End Supply Chain Operations" />

      <ol className="mt-6 flex flex-wrap items-center gap-x-1.5 gap-y-3 xl:flex-nowrap xl:justify-between xl:gap-x-0">
        {supplyChainSteps.map((step, index) => (
          <li
            key={step}
            className="flex shrink-0 items-center gap-1.5 xl:contents"
          >
            <span className="shrink-0 whitespace-nowrap rounded-lg border border-neon/35 bg-card px-3 py-2 text-xs font-medium text-white shadow-sm shadow-neon/10 transition hover:border-neon/70 hover:shadow-neon/20 xl:px-2.5 xl:text-[11px]">
              {step}
            </span>

            {index < supplyChainSteps.length - 1 && (
              <FiArrowRight
                aria-hidden="true"
                className="shrink-0 text-sm text-neon xl:text-xs"
              />
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
