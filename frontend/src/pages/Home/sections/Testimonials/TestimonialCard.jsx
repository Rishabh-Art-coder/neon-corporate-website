export default function TestimonialCard({
  icon: Icon,
  title,
  description,
  status,
}) {
  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-card p-4 transition hover:border-neon/50">
      <div>
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-neon/35 bg-neon/10 text-neon">
          <Icon aria-hidden="true" className="text-lg" />
        </div>

        <h3 className="mt-3 text-sm font-semibold text-white">{title}</h3>
        <p className="mt-2 text-xs leading-relaxed text-gray-300">
          {description}
        </p>
      </div>

      <div className="mt-4 border-t border-white/10 pt-3">
        <span className="inline-block rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-medium tracking-wide text-gray-300">
          {status}
        </span>
      </div>
    </article>
  );
}
