import { useState } from "react";
import { FaShieldAlt } from "react-icons/fa";
import { FiGlobe } from "react-icons/fi";
import {
  footerColumns,
  footerContact,
  footerMeta,
  footerSocials,
} from "@/data/footer.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubscribe = (event) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    setStatus({
      type: "success",
      message: "Subscribed! Trade updates will be sent to your inbox.",
    });
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="bg-gradient-to-b from-[#070f1e] to-[#050b16] text-gray-300"
    >
      <div className="container-shell pt-12 pb-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-[1.35fr_repeat(4,minmax(0,1fr))_1.7fr] xl:gap-8">
          {/* Brand */}
          <div className="flex flex-col items-start sm:col-span-2 lg:col-span-4 xl:col-span-1">
            <a
              href="#home"
              className="flex shrink-0 items-center gap-2.5 text-neon"
            >
              <FiGlobe
                aria-hidden="true"
                className="text-4xl drop-shadow-[0_0_12px_rgba(34,228,245,0.6)]"
              />
              <span className="leading-tight whitespace-nowrap">
                <span className="block text-lg font-bold tracking-wide">
                  {footerMeta.brandName}
                </span>
                <span className="block text-[11px] tracking-[0.2em] text-gray-200">
                  {footerMeta.brandTagline}
                </span>
              </span>
            </a>
          </div>

          {/* Navigation columns */}
          {footerColumns.map(({ title, links }) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-white">{title}</h3>
              <ul className="mt-3 space-y-2 text-xs text-gray-400">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} className="transition hover:text-neon">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Us */}
          <div>
            <h3 className="text-sm font-semibold text-white">Contact Us</h3>
            <ul className="mt-3 space-y-2 text-xs text-gray-400">
              <li>
                <a
                  href={footerContact.phoneHref}
                  className="transition hover:text-neon"
                >
                  Tel {footerContact.phoneLabel}
                </a>
              </li>
              <li>
                <a
                  href={footerContact.emailHref}
                  className="break-all transition hover:text-neon"
                >
                  {footerContact.emailLabel}
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter & socials */}
          <div className="sm:col-span-2 lg:col-span-4 xl:col-span-1">
            <h3 className="text-sm font-semibold text-white">Newsletter</h3>

            <form
              onSubmit={handleSubscribe}
              noValidate
              className="mt-3 flex overflow-hidden rounded-md border border-white/15 bg-white/5 focus-within:border-neon/60"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (status) setStatus(null);
                }}
                placeholder="Enter your email"
                className="min-w-0 flex-1 bg-transparent px-3 py-2 text-xs text-white placeholder-gray-400 outline-none"
              />
              <button
                type="submit"
                className="shrink-0 bg-neon px-4 py-2 text-xs font-semibold text-navy transition hover:brightness-110"
              >
                Subscribe
              </button>
            </form>

            {status && (
              <p
                role="status"
                className={`mt-2 text-xs ${
                  status.type === "error" ? "text-rose-400" : "text-neon"
                }`}
              >
                {status.message}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {footerSocials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs text-gray-300 transition hover:border-neon/60 hover:text-neon"
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}

              <span className="inline-flex items-center gap-1.5 rounded-full border border-neon/35 bg-card px-2.5 py-1 text-[10px] font-semibold tracking-wide text-gray-200">
                <FaShieldAlt aria-hidden="true" className="text-neon" />
                Verified Trade
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 border-t border-white/10 pt-5 text-center text-xs text-gray-400">
          {footerMeta.copyright}
        </div>
      </div>
    </footer>
  );
}
