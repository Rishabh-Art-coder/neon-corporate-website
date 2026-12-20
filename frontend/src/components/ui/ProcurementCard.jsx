export default function ProcurementCard({ procurement }) {
  return (<div className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-3">
    {procurement.map(({ icon: Icon, title }) => (
      <div
        key={title}
        className="flex items-center gap-3 rounded-xl border border-white/10 bg-card p-4 transition hover:border-neon/60"
      >
        <Icon className="shrink-0 text-3xl text-neon" />
        <h3 className="font-semibold leading-snug">{title}</h3>
      </div>
    ))}
  </div>)
}