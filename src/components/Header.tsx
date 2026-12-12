"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";

interface HeaderProps {
  onBookDemo: () => void;
  onServicesClick?: () => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "Services", href: "#service" },
  { label: "Works", href: "#works" },
  { label: "About", href: "#about" },
];

export function Header({ onBookDemo, onServicesClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-3 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto max-w-6xl rounded-2xl border transition-all duration-300 ${
          scrolled
            ? "bg-[#0A0A0A]/85 backdrop-blur-md border-white/12 shadow-[0_12px_36px_-15px_rgba(0,0,0,0.8)]"
            : "bg-black/20 backdrop-blur-sm border-white/10"
        }`}
      >
        <div className="flex h-14 items-center justify-between gap-2 px-3 sm:px-5">
          {/* Top-left Brandex Media Logo */}
          <a
            href="#top"
            className="shrink-0 flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4E86D] rounded-lg"
          >
            <Image
              src="/images/brandex-gold-logo.png"
              alt="Brandex Media"
              width={136}
              height={58}
              priority
              className="h-9 sm:h-10 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90"
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={link.href === "#service" ? onServicesClick : undefined}
                className="text-xs font-medium tracking-wide text-white/85 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Pill CTA Button matching reference */}
          <div className="shrink-0 flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onBookDemo}
              className="group inline-flex items-center gap-2 rounded-full border border-transparent bg-white pl-3.5 pr-1.5 py-1 text-[11px] sm:text-xs font-semibold text-[#050705] whitespace-nowrap transition-all duration-300 hover:border-white/25 hover:bg-black hover:text-white active:scale-[0.98] cursor-pointer"
            >
              <span>Book Demo</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C4E86D] text-[#050705] transition-colors duration-300">
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex h-8 w-8 items-center justify-center text-white hover:text-[#C4E86D] transition-colors rounded-xl border border-white/15 bg-black/30 cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-white/10 px-4 py-3 flex flex-col gap-1.5 bg-[#0A0A0A]/95 rounded-b-2xl">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setMobileOpen(false);
                  if (link.href === "#service") onServicesClick?.();
                }}
                className="rounded-lg px-2.5 py-2 text-sm font-medium text-white/85 hover:bg-white/5 hover:text-[#C4E86D] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
