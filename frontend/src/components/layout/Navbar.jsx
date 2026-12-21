import { useState } from "react";
import { FiGlobe, FiMenu, FiX } from "react-icons/fi";

const links = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "Services", href: "#services" },
  { name: "Global Network", href: "#network" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  const handleClick = (href) => {
    setActive(href);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#home" className="flex shrink-0 items-center gap-2 text-neon">
          <FiGlobe className="text-4xl" />
          <span className="leading-tight whitespace-nowrap">
            <span className="block text-xl font-bold">NEON CORPORATE</span>
            <span className="block text-xs tracking-widest">GLOBAL TRADE</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden gap-4 text-sm lg:flex xl:gap-6">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => handleClick(link.href)}
                className={`whitespace-nowrap border-b-2 pb-1 transition hover:text-neon ${
                  active === link.href
                    ? "border-neon text-neon"
                    : "border-transparent"
                }`}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop buttons */}
        <div className="hidden shrink-0 items-center gap-3 text-sm font-semibold lg:flex">
          <button className="whitespace-nowrap rounded-md border border-white/20 px-4 py-2 hover:border-neon">
            Client Portal
          </button>
          <button className="whitespace-nowrap rounded-md bg-neon px-4 py-2 text-navy shadow-lg shadow-neon/40">
            Get a Quote
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          className="text-2xl lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/10 px-4 py-4 sm:px-6 lg:hidden">
          <ul className="space-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => handleClick(link.href)}
                  className={active === link.href ? "text-neon" : ""}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <button className="mt-4 w-full rounded-md bg-neon py-2 font-semibold text-navy">
            Get a Quote
          </button>
        </div>
      )}
    </header>
  );
}