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
    // <section className="relative z-10 mx-auto -mt-10 max-w-6xl px-4">
      <div className="mt-10 border-y border-white/10 bg-card/60">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-y-4 px-4 py-4 text-sm sm:grid-cols-3 lg:grid-cols-5">
          {items.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center justify-center gap-2 lg:border-r lg:border-white/10 lg:last:border-r-0"
            >
              <Icon className="text-lg text-neon" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    // </section>
  );
}