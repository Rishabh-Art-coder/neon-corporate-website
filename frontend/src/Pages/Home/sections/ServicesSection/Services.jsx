
import services from "../../../../data/services.js"
import SectionTitle from "../../../../components/ui/SectionTitle"
export default function Services() {

  const tittle = "Our Comprehensive Services";
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-14">
      <SectionTitle tittle = {tittle} />

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {services.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="rounded-xl border border-white/10 bg-card p-5 text-center transition hover:-translate-y-1 hover:border-neon/60 hover:shadow-lg hover:shadow-neon/10"
          >
            <Icon className="mx-auto text-4xl text-neon" />
            <h3 className="mt-3 font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-gray-400">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}