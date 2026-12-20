import { FaShip, FaPlane, FaTruck, FaTrain, FaBoxOpen } from "react-icons/fa";

const items = [
  { icon: FaShip, label: "Sea Freight" },
  { icon: FaPlane, label: "Air Freight" },
  { icon: FaTruck, label: "Land Transportation" },
  { icon: FaTrain, label: "Rail Logistics" },
  { icon: FaBoxOpen, label: "Express Cargo" },
];

export default function FreightStrip() {
  return (
    <section className="mt-10 border-y border-white/10 bg-card/60">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-4 px-4 py-4 text-sm sm:grid-cols-6 sm:px-6 lg:grid-cols-5 lg:px-8">
        {items.map(({ icon: Icon, label }, index) => (
          <li
            key={label}
            className={`flex items-center justify-center gap-2 text-center lg:col-span-1 lg:border-r lg:border-white/10 lg:last:border-r-0 ${
              index < 3
                ? "sm:col-span-2"
                : index === 3
                  ? "sm:col-span-3"
                  : "col-span-2 sm:col-span-3"
            }`}
          >
            <Icon className="shrink-0 text-lg text-neon" />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
