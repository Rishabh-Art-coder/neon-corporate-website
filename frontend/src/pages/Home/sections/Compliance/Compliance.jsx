import { documentation } from "../../../../data/compilanceData.js";
import SectionTitle from "../../../../components/ui/SectionTitle.jsx";

export default function Compliance() {
  return (
    <section
      id="compliance"
      className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 lg:px-8"
    >
      <SectionTitle title="Documentation & Compliance" />

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {documentation.map(({ icon: Icon, title, items }) => (
          <article
            key={title}
            className="flex items-start gap-4 rounded-xl border border-white/10 bg-card p-5 transition hover:border-neon/60"
          >
            <Icon className="mt-0.5 shrink-0 text-3xl text-neon" />
            <div>
              <h3 className="font-semibold">{title}</h3>
              <ul className="mt-2 space-y-1 text-sm text-gray-300">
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
