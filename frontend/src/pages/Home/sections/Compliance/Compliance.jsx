import { documentation } from "@/data/compliance.js";
import SectionTitle from "@/components/ui/SectionTitle.jsx";

export default function Compliance() {
  return (
    <section id="compliance" className="flex flex-col">
      <SectionTitle title="Documentation & Compliance" />

      <div className="mt-6 grid flex-1 gap-4 sm:grid-cols-2">
        {documentation.map(({ icon: Icon, title, items }) => (
          <article
            key={title}
            className="flex items-start gap-3 rounded-xl border border-white/10 bg-card p-4 transition hover:border-neon/60"
          >
            <Icon className="mt-0.5 shrink-0 text-2xl text-neon" />
            <div className="min-w-0">
              <h3 className="text-sm font-semibold">{title}</h3>
              <ul className="mt-2 space-y-1 text-xs leading-relaxed text-gray-300">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
