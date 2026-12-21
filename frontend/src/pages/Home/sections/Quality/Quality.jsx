import { quality } from "@/data/quality.js";
import SectionTitle from "@/components/ui/SectionTitle.jsx";

export default function Quality() {
  return (
    <section id="quality" className="flex flex-col">
      <SectionTitle title="Quality Assurance & Inspection" />

      <div className="mt-6 grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
        {quality.map(({ icon: Icon, title }) => (
          <article
            key={title}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-card p-3.5 transition hover:border-neon/60"
          >
            <Icon className="shrink-0 text-2xl text-neon" />
            <h3 className="text-sm font-semibold leading-snug">{title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
