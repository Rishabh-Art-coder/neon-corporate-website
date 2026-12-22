import { whyChooseItems } from "@/data/whyChoose.js";
import SectionTitle from "@/components/ui/SectionTitle.jsx";

export default function WhyChoose() {
  return (
    <section id="why-choose" className="flex flex-col">
      <SectionTitle title="Why Businesses Choose Neon" />

      <div className="mt-6 grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
        {whyChooseItems.map(({ icon: Icon, title }) => (
          <article
            key={title}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-card p-3.5 transition hover:border-neon/60 hover:shadow-lg hover:shadow-neon/10"
          >
            <Icon aria-hidden="true" className="shrink-0 text-2xl text-neon" />
            <h3 className="text-xs font-semibold leading-snug text-white sm:text-[13px]">
              {title}
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
}
