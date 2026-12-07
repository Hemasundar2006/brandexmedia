"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CORE_PILLARS, MORE_CAPABILITIES } from "@/data/portfolio";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";

interface CorePillarsSectionProps {
  onSelectService: (serviceName: string) => void;
}

const PILLAR_IMAGES = [
  "/images/work-1.svg",
  "/images/work-2.svg",
  "/images/shoot-1.svg",
];

export function CorePillarsSection({
  onSelectService,
}: CorePillarsSectionProps) {
  return (
    <section
      id="service"
      className="py-16 sm:py-24 px-4 sm:px-6 border-b border-white/10 bg-[#050705]"
    >
      <div className="mx-auto max-w-6xl">
        {/* Two-Column Editorial Intro matching reference lower half */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C4E86D]">
                Core Pillars
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]">
                Shaping Brands That{" "}
                <span className="text-[#C4E86D]">Command Attention.</span>
              </h2>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-5">
              <p className="text-base sm:text-lg text-white/85 leading-relaxed">
                Three flagship studio divisions backed by specialized creative,
                creator, and performance disciplines built for India and the USA.
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <span className="text-xs text-white/50">
                  Let&apos;s Build Something Meaningful Together
                </span>
                <a
                  href="#connect"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C4E86D] pl-4 pr-1.5 py-1.5 text-xs font-semibold text-[#050705] transition-all hover:bg-[#d8f38f] active:scale-[0.98]"
                >
                  <span>Get in touch</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#050705]">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 3-Card Visual Pillar Grid with Architectural Angled Cuts */}
        <StaggerGrid className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {CORE_PILLARS.map((pillar, idx) => (
            <StaggerItem key={pillar.index}>
              <div className="group relative h-full flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-[#0B100C] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C4E86D]/55 hover:shadow-[0_24px_50px_-20px_rgba(196,232,109,0.22)]">
                {/* Diagonal-Cut Visual Header */}
                <div className="relative p-3 pb-0">
                  <div
                    className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#050705]"
                    style={{
                      clipPath: "polygon(0 0, 100% 0, 100% 84%, 86% 100%, 0 100%)",
                    }}
                  >
                    <Image
                      src={PILLAR_IMAGES[idx] || "/images/shoot-1.svg"}
                      alt={pillar.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={`object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
                        idx === 0
                          ? "brightness-[0.35] contrast-125 grayscale group-hover:brightness-50"
                          : "grayscale contrast-125 group-hover:grayscale-0"
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050705] via-[#0F5132]/15 to-transparent"
                    />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="rounded-full bg-[#050705]/90 border border-[#C4E86D]/40 backdrop-blur-md px-3 py-1 font-mono text-[11px] font-bold text-[#C4E86D]">
                        {pillar.index}
                      </span>
                      <span className="rounded-full bg-[#050705]/85 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/85">
                        {pillar.tag}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-[#C4E86D] transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10">
                    <a
                      href="#connect"
                      onClick={() => onSelectService(pillar.serviceId)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#C4E86D] hover:text-white transition-colors"
                    >
                      <span>Explore Pillar</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* More Capabilities & Collaborations (04 - 12) */}
        <Reveal delay={0.1}>
          <div className="mt-14 sm:mt-16">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/60">
                More Capabilities &amp; Collaborations
              </p>
              <a
                href="#connect"
                className="font-mono text-xs uppercase tracking-[0.14em] text-[#C4E86D] hover:text-white transition-colors"
              >
                All Services →
              </a>
            </div>

            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {MORE_CAPABILITIES.map((cap) => (
                <StaggerItem key={cap.index}>
                  <a
                    href="#connect"
                    onClick={() => onSelectService(cap.title)}
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#0B100C] px-4 py-3.5 transition-all duration-200 hover:border-[#C4E86D]/45 hover:bg-[#0E130E]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono text-xs text-[#C4E86D] shrink-0">
                        {cap.index}
                      </span>
                      <span className="text-sm font-medium text-white truncate group-hover:text-[#C4E86D] transition-colors">
                        {cap.title}
                      </span>
                    </div>
                    <span className="ml-3 shrink-0 rounded-full bg-white/5 border border-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/60">
                      {cap.tag}
                    </span>
                  </a>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
