"use client";
import { useState, useEffect } from "react";

const links = ["About", "Skills", "Projects", "Results", "Reviews", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-paper/95 backdrop-blur-sm border-b border-ash" : "bg-transparent"
      }`}
    >
      <div className="max-w-site mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a
          href="#"
          className="font-display text-lg font-semibold tracking-tight text-ink"
        >
          HAG<span className="text-steel">.</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-sm font-body text-graphite hover:text-ink transition-colors link-underline"
            >
              {l}
            </a>
          ))}
          <a
            href="mailto:hafizaamnaghaffar@gmail.com"
            className="text-sm font-body bg-ink text-paper px-4 py-2 hover:bg-graphite transition-colors"
          >
            Hire Me
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-px bg-ink transition-transform duration-300 ${open ? "translate-y-2.5 rotate-45" : ""}`} />
          <span className={`block w-6 h-px bg-ink transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-px bg-ink transition-transform duration-300 ${open ? "-translate-y-2.5 -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-paper border-t border-ash px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-sm font-body text-graphite hover:text-ink transition-colors"
              onClick={() => setOpen(false)}
            >
              {l}
            </a>
          ))}
          <a
            href="mailto:hafizaamnaghaffar@gmail.com"
            className="text-sm font-body bg-ink text-paper px-4 py-2 text-center"
            onClick={() => setOpen(false)}
          >
            Hire Me
          </a>
        </div>
      )}
    </header>
  );
}
