import services from "../../../../data/services.js";
import Card from "../../../../components/ui/Card.jsx";
import SectionTitle from "../../../../components/ui/SectionTitle.jsx";

export default function Services() {
  return (
    <section
      id="services"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <SectionTitle title="Our Comprehensive Services" />

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {services.map((service, index) => (
          <Card
            key={service.title}
            icon={service.icon}
            title={service.title}
            desc={service.desc}
            className={
              index === services.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""
            }
          />
        ))}
      </div>
    </section>
  );
}
