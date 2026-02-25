"use client";

import { useState, useEffect } from "react";
import clsx from "clsx";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Reservations", href: "#reservations" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-md py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <span
            className={clsx(
              "font-display text-2xl font-bold transition-colors",
              scrolled ? "text-stone-900" : "text-white"
            )}
          >
            La Maison
          </span>
          <span className="text-amber-500 text-xl">✦</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={clsx(
                "text-sm font-medium tracking-wide transition-colors hover:text-amber-500",
                scrolled ? "text-stone-700" : "text-white/90"
              )}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservations"
            className="bg-amber-600 text-white text-sm font-semibold px-5 py-2 rounded-full hover:bg-amber-700 transition-colors"
          >
            Reserve Now
          </a>
        </nav>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={clsx(
            "md:hidden flex flex-col gap-1.5 p-2",
            scrolled ? "text-stone-900" : "text-white"
          )}
          aria-label="Toggle menu"
        >
          <span
            className={clsx(
              "block w-6 h-0.5 bg-current transition-transform duration-300",
              mobileOpen && "rotate-45 translate-y-2"
            )}
          />
          <span
            className={clsx(
              "block w-6 h-0.5 bg-current transition-opacity duration-300",
              mobileOpen && "opacity-0"
            )}
          />
          <span
            className={clsx(
              "block w-6 h-0.5 bg-current transition-transform duration-300",
              mobileOpen && "-rotate-45 -translate-y-2"
            )}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={clsx(
          "md:hidden overflow-hidden transition-all duration-300 bg-white/98 backdrop-blur-sm",
          mobileOpen ? "max-h-64" : "max-h-0"
        )}
      >
        <nav className="flex flex-col px-4 pb-6 pt-2 gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-stone-700 font-medium py-1 border-b border-stone-100 hover:text-amber-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservations"
            onClick={() => setMobileOpen(false)}
            className="bg-amber-600 text-white font-semibold px-5 py-2.5 rounded-full text-center hover:bg-amber-700 transition-colors"
          >
            Reserve Now
          </a>
        </nav>
      </div>
    </header>
  );
}
