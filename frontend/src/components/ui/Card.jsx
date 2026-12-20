export default function Card({ icon: Icon, title, desc, className = "" }) {
  return (
    <div
      className={`rounded-xl border border-white/10 bg-card p-5 text-center transition hover:-translate-y-1 hover:border-neon/60 hover:shadow-lg hover:shadow-neon/10 ${className}`}
    >
      <Icon className="mx-auto text-4xl text-neon" />
      <h3 className="mt-3 font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-gray-400">{desc}</p>
    </div>
  );
}
