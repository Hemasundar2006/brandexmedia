"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface FooterProps {
  onBookDemo: () => void;
}

export function Footer({ onBookDemo }: FooterProps) {
  return (
    <footer className="mt-auto bg-[#050705] text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20">
        {/* Top CTA Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-12 border-b border-white/10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C4E86D]">
              Have an urgent campaign brief?
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Creative ideas. Digital experiences.{" "}
              <span className="text-[#C4E86D]">Real growth.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onBookDemo}
            className="group inline-flex items-center gap-2.5 self-start md:self-auto rounded-full border border-transparent bg-white pl-5 pr-1.5 py-1.5 text-sm font-semibold text-[#050705] transition-all duration-300 hover:border-white/25 hover:bg-black hover:text-white cursor-pointer"
          >
            <span>Book a Demo</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C4E86D] text-[#050705] transition-colors duration-300">
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </button>
        </div>

        {/* Multi-column Agency Footer */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex items-center">
              <Image
                src="/images/brandex-gold-logo.png"
                alt="Brandex Media"
                width={160}
                height={68}
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              BrandEx Media is a modern creative agency and production studio
              based in IND &amp; USA. We build brands that demand attention.
            </p>
            <div className="text-xs text-white/55 space-y-1 font-mono">
              <p>
                4-61-2, Lawsons Bay Colony, Pedda Waltair, Visakhapatnam, Andhra
                Pradesh 530017
              </p>
              <p>+91 9494835771 / +91 7995138462</p>
              <p className="text-[#C4E86D]">teambrandexmedia@gmail.com</p>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C4E86D]">
              Explore
            </p>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="#works" className="hover:text-white transition-colors">
                  Work &amp; Case Studies
                </a>
              </li>
              <li>
                <a href="#service" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#connect" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C4E86D]">
              Services
            </p>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Content Creation</li>
              <li>Social Media Marketing</li>
              <li>Branding &amp; Identity</li>
              <li>Commercial Production</li>
              <li>Influencer Marketing</li>
              <li>Digital Marketing</li>
              <li>Web Development</li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C4E86D]">
              Connect
            </p>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919010205771"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp Desk
                </a>
              </li>
              <li>
                <a
                  href="mailto:teambrandexmedia@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  Direct Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/50">
          <p>© 2026 BrandEx Media. All rights reserved. Registered Creative Agency.</p>
          <a
            href="#connect"
            className="font-mono text-[#C4E86D] hover:text-white transition-colors"
          >
            Start a Project with BrandEx →
          </a>
        </div>
      </div>
    </footer>
  );
}
