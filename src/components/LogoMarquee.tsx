"use client";

import React from "react";
import Image from "next/image";
import { CLIENT_BRANDS } from "@/data/portfolio";

export function LogoMarquee() {
  const repeated = [...CLIENT_BRANDS, ...CLIENT_BRANDS];

  return (
    <section
      aria-label="Brands We Worked With"
      className="relative z-10 -mt-10 pt-16 pb-8 sm:pt-20 sm:pb-10 rounded-b-[2.25rem] sm:rounded-b-[3rem] bg-[#0B100C] border-b border-white/10 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center gap-6">
        <div className="shrink-0 lg:w-48">
          <p className="text-xs font-medium text-white/65 leading-snug">
            Trusted by Brands
            <br className="hidden lg:inline" /> We&apos;ve Helped Shape
          </p>
        </div>

        <div className="marquee-wrapper relative flex-1 overflow-hidden py-1">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-16 bg-gradient-to-r from-[#0B100C] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16 bg-gradient-to-l from-[#0B100C] to-transparent" />

          <div className="animate-marquee-rtl items-center">
            {repeated.map((brand, idx) => (
              <div
                key={`${brand.name}-${idx}`}
                className={`mx-2.5 flex h-14 w-32 sm:h-16 sm:w-36 shrink-0 items-center justify-center rounded-xl border p-2.5 transition-all duration-300 hover:scale-[1.03] hover:border-[#C4E86D]/60 ${
                  brand.surface === "dark"
                    ? "border-white/12 bg-[#050705]"
                    : "border-white/12 bg-white/95"
                }`}
              >
                <div className="relative h-full w-full">
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    fill
                    sizes="144px"
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
