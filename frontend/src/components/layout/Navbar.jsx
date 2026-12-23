import { useEffect, useState } from "react";
import { FiGlobe, FiMenu, FiX } from "react-icons/fi";

const links = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#why-choose" },
  { name: "Products", href: "#products" },
  { name: "Services", href: "#services" },
  { name: "Global Network", href: "#network" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActive(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleClick = (href) => {
    setActive(href);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/90 backdrop-blur">
      <nav className="container-shell flex items-center justify-between gap-4 py-3">
        {/* Logo */}
        <a
          href="#home"
          onClick={() => handleClick("#home")}
          className="flex shrink-0 items-center gap-2 text-neon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon"
        >
          <FiGlobe aria-hidden="true" className="text-4xl" />
          <span className="leading-tight whitespace-nowrap">
            <span className="block text-xl font-bold tracking-wide">
              NEON CORPORATE
            </span>
            <span className="block text-xs tracking-[0.18em] text-gray-200">
              GLOBAL TRADE
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden gap-5 text-sm lg:flex xl:gap-7">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => handleClick(link.href)}
                className={`border-b-2 pb-1 whitespace-nowrap transition hover:text-neon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon ${
                  active === link.href
                    ? "border-neon text-neon"
                    : "border-transparent text-gray-200"
                }`}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="hidden shrink-0 items-center gap-3 text-sm font-semibold lg:flex">
          <a
            href="#tracking"
            className="rounded-md border border-white/20 px-4 py-2 whitespace-nowrap transition hover:border-neon hover:text-neon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon"
          >
            Client Portal
          </a>
          <a
            href="#contact"
            className="rounded-md bg-neon px-4 py-2 whitespace-nowrap text-navy shadow-lg shadow-neon/40 transition hover:-translate-y-0.5 hover:shadow-neon/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon"
          >
            Get a Quote
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="rounded-md p-1.5 text-2xl transition hover:text-neon focus-visible:outline-2 focus-visible:outline-neon lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="container-shell border-t border-white/10 py-4 lg:hidden">
          <ul className="space-y-3 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => handleClick(link.href)}
                  className={`block py-0.5 transition hover:text-neon ${
                    active === link.href ? "font-semibold text-neon" : ""
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            <a
              href="#tracking"
              onClick={() => setOpen(false)}
              className="rounded-md border border-white/20 py-2 text-center text-sm font-semibold transition hover:border-neon hover:text-neon"
            >
              Client Portal
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="rounded-md bg-neon py-2 text-center text-sm font-semibold text-navy transition hover:brightness-110"
            >
              Get a Quote
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
