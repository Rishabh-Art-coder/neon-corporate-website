import SectionTitle from "../../../../components/ui/SectionTitle.jsx";
import { products } from "../../../../data/products.js";

export default function ProductPortfilio() {

  const tittle = "Explore Our Global Product Portfolio"
  return (
    <section id="products" className="mx-auto max-w-6xl px-4 pb-14">
      <SectionTitle tittle={tittle} />

      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {products.map(({ title, desc, img }) => (
          <article
            key={title}
            className="overflow-hidden rounded-xl border border-white/10 bg-card transition hover:-translate-y-1 hover:border-neon/60"
          >
            <div className="h-28 bg-gradient-to-br from-card to-navy">
              <img
                src={img}
                alt={title}
                loading="lazy"
                className="h-full w-full object-cover"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            </div>
            <div className="p-3">
              <h3 className="text-sm font-semibold">{title}</h3>
              <p className="mt-1 text-xs text-gray-400">{desc}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 text-center">
        <span className="inline-block rounded-full border border-neon/40 px-4 py-2 text-sm text-neon">
          + Additional Specialized Product Categories Available
        </span>
      </div>
    </section>
  );
}