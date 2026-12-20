import { FaCheck } from "react-icons/fa";
import { procurement, whyProcurement } from "../../../../data/procurement.js";
import SectionTitle from "../../../../components/ui/SectionTitle.jsx";
import ProcurementCard from "../../../../components/ui/ProcurementCard.jsx";

export default function Procurement() {
  return (
    <section
      id="procurement"
      className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 lg:px-8"
    >
      <SectionTitle title="Procurement Solutions - End-to-End Global Sourcing" />

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {/* 6 cards */}
        <ProcurementCard procurement={procurement} />

        {/* Why choose */}
        <div className="rounded-xl border border-white/10 bg-card p-5">
          <h3 className="font-semibold">Why Choose Our Procurement Network?</h3>
          <ul className="mt-3 space-y-2 text-sm text-gray-300">
            {whyProcurement.map((text) => (
              <li key={text} className="flex items-start gap-2">
                <FaCheck className="mt-1 shrink-0 text-neon" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
