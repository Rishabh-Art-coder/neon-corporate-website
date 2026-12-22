import { FaCheck } from "react-icons/fa";
import { warehouseFeatures } from "@/data/warehouse.js";

export default function Warehouse() {
  return (
    <section
      id="warehousing"
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-card shadow-[0_0_30px_rgba(34,228,245,0.08)] transition hover:border-neon/40"
    >
      <div className="flex flex-col sm:min-h-[260px] sm:flex-row">
        {/* Left content */}
        <div className="relative z-10 flex flex-col justify-center p-6 sm:w-[56%] sm:p-7">
          <h2 className="text-lg font-bold uppercase leading-tight tracking-wide text-white sm:text-xl">
            Warehousing &amp;
            <span className="block">Distribution</span>
          </h2>

          <ul className="mt-5 space-y-2.5 text-sm text-gray-200">
            {warehouseFeatures.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <FaCheck
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-xs text-neon"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right image blended smoothly into card */}
        <div className="relative h-52 w-full sm:absolute sm:inset-y-0 sm:right-0 sm:h-auto sm:w-[54%]">
          <img
            src="/images/warehouse.jpg"
            alt="Distribution warehouse with storage racks and forklift"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-card via-card/25 to-transparent sm:hidden"
          />
          <div
            aria-hidden="true"
            className="hidden bg-gradient-to-r from-card via-card/55 to-transparent sm:absolute sm:inset-0 sm:block"
          />
        </div>
      </div>
    </section>
  );
}
