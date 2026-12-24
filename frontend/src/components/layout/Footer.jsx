import { FiGlobe } from "react-icons/fi";
import {
  footerColumns,
  footerContactActions,
  footerContactNote,
  footerMeta,
} from "@/data/footer.js";
import { useNewsletter } from "@/hooks/useNewsletter.js";

export default function Footer({ onOpenModal }) {
  const { email, status, handleEmailChange, handleSubscribe } = useNewsletter();

  return (
    <footer
      id="contact"
      className="bg-gradient-to-b from-[#070f1e] to-[#050b16] text-gray-300"
    >
      <div className="container-shell pt-10 pb-8 sm:pt-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 lg:grid-cols-4 xl:grid-cols-[minmax(210px,1.35fr)_repeat(4,minmax(0,1fr))_1.7fr] xl:gap-8">
          {/* Brand */}
          <div className="col-span-2 flex flex-col items-start border-b border-white/10 pb-6 sm:border-b-0 sm:pb-0 lg:col-span-4 xl:col-span-1">
            <a
              href="#home"
              className="flex shrink-0 items-center gap-2.5 text-neon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon"
            >
              <FiGlobe
                aria-hidden="true"
                className="text-3xl drop-shadow-[0_0_12px_rgba(34,228,245,0.6)] sm:text-4xl"
              />
              <span className="leading-tight whitespace-nowrap">
                <span className="block text-base font-bold tracking-wide sm:text-lg">
                  {footerMeta.brandName}
                </span>
                <span className="block text-[10px] tracking-[0.2em] text-gray-200 sm:text-[11px]">
                  {footerMeta.brandTagline}
                </span>
              </span>
            </a>
          </div>

          {/* Navigation columns */}
          {footerColumns.map(({ title, links }) => (
            <div key={title} className="min-w-0">
              <h3 className="text-sm font-semibold text-white">{title}</h3>
              <ul className="mt-2.5 space-y-0.5 text-[13px] text-gray-400 sm:mt-3 sm:space-y-1 sm:text-xs">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="inline-block py-1 transition hover:text-neon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Us */}
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-white">Contact Us</h3>
            <ul className="mt-2.5 space-y-0.5 text-[13px] text-gray-400 sm:mt-3 sm:space-y-1 sm:text-xs">
              {footerContactActions.map(({ label, modalType }) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => onOpenModal(modalType)}
                    className="py-1 text-left leading-snug transition hover:text-neon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-2.5 text-[11px] leading-relaxed text-gray-400">
              {footerContactNote}
            </p>
          </div>

          {/* Newsletter */}
          <div className="col-span-2 border-t border-white/10 pt-6 sm:border-t-0 sm:pt-0 lg:col-span-4 xl:col-span-1">
            <h3 className="text-sm font-semibold text-white">Newsletter</h3>

            <form
              onSubmit={handleSubscribe}
              noValidate
              className="mt-3 flex flex-col gap-2.5 sm:max-w-md sm:flex-row sm:gap-0 sm:overflow-hidden sm:rounded-md sm:border sm:border-white/15 sm:bg-white/5 sm:focus-within:border-neon/60 xl:max-w-none"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={handleEmailChange}
                placeholder="Enter your email"
                className="min-h-[44px] min-w-0 flex-1 rounded-md border border-white/15 bg-white/5 px-3.5 py-2.5 text-base text-white placeholder-gray-400 outline-none transition focus:border-neon/60 sm:min-h-[38px] sm:rounded-none sm:border-0 sm:bg-transparent sm:px-3 sm:py-2 sm:text-xs"
              />
              <button
                type="submit"
                className="min-h-[44px] shrink-0 rounded-md bg-neon px-4 py-2.5 text-sm font-semibold text-navy transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon sm:min-h-[38px] sm:rounded-none sm:py-2 sm:text-xs sm:focus-visible:-outline-offset-2"
              >
                Subscribe
              </button>
            </form>

            {status && (
              <p
                role="status"
                className={`mt-2 text-xs leading-relaxed ${
                  status.type === "error" ? "text-rose-400" : "text-neon"
                }`}
              >
                {status.message}
              </p>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 border-t border-white/10 px-2 pt-5 text-center text-xs leading-relaxed text-gray-400 sm:mt-10 sm:px-0">
          {footerMeta.copyright}
        </div>
      </div>
    </footer>
  );
}
