"use client";
import { useState, useEffect } from "react";

const links: { label: string; href: string; external?: boolean }[] = [
  { label: "About", href: "#about" },
  { label: "How I Work", href: "#how-i-work" },
  { label: "Services", href: "#services" },
  { label: "Cannabis", href: "/cannabis" },
  { label: "Approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
  { label: "Preparation", href: "#preparation" },
  { label: "Resources", href: "/resources" },
];

const preparation = [
  { label: "Lumenate Nova", href: "/nova" },
  { label: "Breathwork", href: "/breathwork" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "nav-blur" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
        {/* Logo */}
        <a href="/" className="font-display text-xl font-medium tracking-wide text-star hover:text-gold transition-colors whitespace-nowrap shrink-0">
          Psychedelic Therapy <span className="text-gold">Ontario</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden xl:flex items-center gap-6">
          {links.map((l) =>
            l.label === "Preparation" ? (
            <li key={l.href} className="relative group">
              <button
                type="button"
                className="font-body text-sm text-mist hover:text-star group-hover:text-star group-focus-within:text-star transition-colors tracking-wide inline-flex items-center gap-1"
                aria-haspopup="true"
              >
                Preparation <span className="text-[10px]">▾</span>
              </button>
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 hidden group-hover:block group-focus-within:block">
                <ul className="nav-blur border border-lavender/15 rounded-xl py-2 min-w-44 shadow-lg">
                  {preparation.map((p) => (
                    <li key={p.href}>
                      <a
                        href={p.href}
                        className="block px-4 py-2 font-body text-sm text-mist hover:text-star hover:bg-lavender/10 transition-colors whitespace-nowrap"
                      >
                        {p.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            ) : (
            <li key={l.href}>
              <a
                href={l.href}
                {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="font-body text-sm text-mist hover:text-star transition-colors tracking-wide whitespace-nowrap"
              >
                {l.label}
              </a>
            </li>
            )
          )}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden xl:inline-flex shrink-0 items-center gap-2 px-5 py-2 whitespace-nowrap rounded-full border border-gold/40 text-gold text-sm font-medium hover:bg-gold/10 transition-all btn-glow"
        >
          Free Consult
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="xl:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-star transition-all ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-0.5 bg-star transition-all ${open ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-star transition-all ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="xl:hidden nav-blur border-t border-lavender/10 px-6 py-4 flex flex-col gap-4">
          {links.map((l) =>
            l.label === "Preparation" ? (
            <div key={l.href} className="flex flex-col gap-3">
              <span className="text-star/80 text-sm tracking-wide">Preparation</span>
              {preparation.map((p) => (
                <a
                  key={p.href}
                  href={p.href}
                  onClick={() => setOpen(false)}
                  className="pl-4 border-l border-lavender/20 text-mist hover:text-star text-sm tracking-wide transition-colors"
                >
                  {p.label}
                </a>
              ))}
            </div>
            ) : (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="text-mist hover:text-star text-sm tracking-wide transition-colors"
            >
              {l.label}
            </a>
            )
          )}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 text-center px-5 py-2 rounded-full border border-gold/40 text-gold text-sm hover:bg-gold/10 transition-all"
          >
            Free Consult
          </a>
        </div>
      )}
    </header>
  );
}
