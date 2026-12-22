import { FaStar } from "react-icons/fa";

export default function TestimonialCard({
  rating,
  quote,
  company,
  subtitle,
  initials,
  avatar,
}) {
  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-card p-4 transition hover:border-neon/50">
      <div>
        <div
          className="flex items-center gap-0.5 text-amber-400"
          aria-label={`${rating} out of 5 stars`}
        >
          {Array.from({ length: rating }).map((_, index) => (
            <FaStar key={index} aria-hidden="true" className="text-xs" />
          ))}
        </div>

        <blockquote className="mt-2.5 text-xs leading-relaxed text-gray-300">
          &ldquo;{quote}&rdquo;
        </blockquote>
      </div>

      <div className="mt-4 flex items-center gap-2.5">
        {avatar ? (
          <img
            src={avatar}
            alt={company}
            className="h-8 w-8 shrink-0 rounded-full border border-neon/40 object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neon/40 bg-neon/10 text-[11px] font-semibold text-neon"
          >
            {initials}
          </span>
        )}

        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-white">{company}</p>
          <p className="truncate text-[11px] text-gray-400">{subtitle}</p>
        </div>
      </div>
    </article>
  );
}
