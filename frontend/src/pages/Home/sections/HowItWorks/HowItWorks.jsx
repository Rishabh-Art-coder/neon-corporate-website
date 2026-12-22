import { howItWorksSteps } from "@/data/howItWorks.js";
import SectionTitle from "@/components/ui/SectionTitle.jsx";

const ACTIVE_STEP_COUNT = 5;

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8"
    >
      <SectionTitle title="How Neon Corporate Global Trade Works" />

      <ol className="mt-8 flex flex-col lg:flex-row lg:items-start">
        {howItWorksSteps.map((step, index) => {
          const isFirst = index === 0;
          const isLast = index === howItWorksSteps.length - 1;
          const isActive = index < ACTIVE_STEP_COUNT;
          const isNextActive = index + 1 < ACTIVE_STEP_COUNT;

          return (
            <li
              key={step.number}
              className="group relative flex items-start gap-4 pb-7 last:pb-0 lg:flex-1 lg:flex-col lg:items-center lg:gap-0 lg:pb-0 lg:text-center"
            >
              {/* Mobile vertical connector */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={`absolute left-[19px] top-10 bottom-0 w-0.5 lg:hidden ${
                    isNextActive
                      ? "bg-neon shadow-[0_0_8px_rgba(34,228,245,0.65)]"
                      : "bg-white/20"
                  }`}
                />
              )}

              {/* Step node + desktop horizontal connectors */}
              <div className="flex shrink-0 items-center lg:w-full">
                <span
                  aria-hidden="true"
                  className={`hidden h-0.5 flex-1 lg:block ${
                    isFirst
                      ? "invisible"
                      : isActive
                        ? "bg-neon shadow-[0_0_8px_rgba(34,228,245,0.65)]"
                        : "bg-white/20"
                  }`}
                />

                <span
                  className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-sm font-semibold transition ${
                    isActive
                      ? "border-neon bg-card text-white shadow-[0_0_16px_rgba(34,228,245,0.6)] ring-2 ring-neon/25"
                      : "border-white/20 bg-card/80 text-gray-400 group-hover:border-neon/70 group-hover:text-white group-hover:shadow-[0_0_12px_rgba(34,228,245,0.4)]"
                  }`}
                >
                  {step.number}
                </span>

                <span
                  aria-hidden="true"
                  className={`hidden h-0.5 flex-1 lg:block ${
                    isLast
                      ? "invisible"
                      : isNextActive
                        ? "bg-neon shadow-[0_0_8px_rgba(34,228,245,0.65)]"
                        : "bg-white/20"
                  }`}
                />
              </div>

              <h3
                className={`mt-2 max-w-[16rem] text-sm font-medium leading-snug lg:mt-4 lg:max-w-[9.5rem] lg:px-1 ${
                  isActive ? "text-white" : "text-gray-300"
                }`}
              >
                {step.title}
              </h3>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
