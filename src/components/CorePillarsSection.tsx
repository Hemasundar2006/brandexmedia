"use client";

import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Sparkles } from "lucide-react";
import { CORE_PILLARS, MORE_CAPABILITIES } from "@/data/portfolio";
import { Reveal3D } from "./MotionPrimitives";

interface CorePillarsSectionProps {
  onSelectService: (serviceName: string) => void;
  explorePrompted: boolean;
}

const PILLAR_VIDEOS = [
  "/videos/digital-marketing.mp4",
  "/videos/event-promotions.mp4",
  "/videos/production-studio.mp4",
];

export function CorePillarsSection({
  onSelectService,
  explorePrompted,
}: CorePillarsSectionProps) {
  const [showAllServices, setShowAllServices] = useState(false);

  return (
    <section
      id="service"
      className="py-16 sm:py-24 px-4 sm:px-6 border-b border-white/10 bg-[#050705] overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        {/* Two-Column Editorial Intro */}
        <Reveal3D direction="up">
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
        </Reveal3D>

        {/* Alternating Left / Right 3D Services Showcase */}
        <div className="mt-14 space-y-8 sm:space-y-10">
          {CORE_PILLARS.map((pillar, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <Reveal3D
                key={pillar.index}
                direction={isLeft ? "left" : "right"}
                delay={0.05}
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${
                    isLeft ? "" : "lg:text-left"
                  }`}
                >
                  {/* Responsive Card: Mobile = Full Media + Compact Translucent Bar | Desktop = Side-by-Side */}
                  <div
                    className={`lg:col-span-10 ${
                      isLeft ? "lg:col-start-1" : "lg:col-start-3"
                    } group relative overflow-hidden rounded-3xl border border-white/12 bg-[#0B100C] transition-all duration-300 hover:border-[#C4E86D]/55 hover:shadow-[0_24px_50px_-20px_rgba(196,232,109,0.22)]`}
                  >
                    {/* MOBILE VIEW ONLY: Full Video + Small Translucent Black Overlay */}
                    <div className="md:hidden relative h-[380px] w-full bg-black flex items-center justify-center">
                      <video
                        src={PILLAR_VIDEOS[idx]}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        className="h-full w-full object-contain"
                      />

                      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
                        <span className="rounded-full bg-black/75 border border-[#C4E86D]/40 backdrop-blur-md px-3 py-1 font-mono text-[11px] font-bold text-[#C4E86D]">
                          {pillar.index}
                        </span>
                        <span className="rounded-full bg-black/70 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/85">
                          {pillar.tag}
                        </span>
                      </div>

                      <div className="absolute bottom-3 left-3 right-3 z-10 rounded-2xl border border-white/12 bg-black/70 backdrop-blur-md p-3.5">
                        <div className="flex items-end justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="text-base font-bold tracking-tight text-white">
                              {pillar.title}
                            </h3>
                            <p className="mt-0.5 text-[11px] leading-snug text-white/75 line-clamp-2">
                              {pillar.description}
                            </p>
                          </div>
                          <a
                            href="#connect"
                            onClick={() => onSelectService(pillar.serviceId)}
                            className="shrink-0 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#C4E86D]"
                          >
                            <span>Explore</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* DESKTOP VIEW: Side-by-Side Alternating Left / Right */}
                    <div
                      className={`hidden md:grid md:grid-cols-12 items-stretch ${
                        isLeft ? "" : "md:[direction:rtl]"
                      }`}
                    >
                      <div className="md:col-span-5 p-3 md:[direction:ltr]">
                        <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-black">
                          <video
                            src={PILLAR_VIDEOS[idx]}
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="auto"
                            className="h-full w-full object-contain"
                          />
                          <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
                            <span className="rounded-full bg-[#050705]/85 border border-[#C4E86D]/40 backdrop-blur-md px-3 py-1 font-mono text-[11px] font-bold text-[#C4E86D]">
                              {pillar.index}
                            </span>
                            <span className="rounded-full bg-[#050705]/80 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/85">
                              {pillar.tag}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="md:col-span-7 p-8 flex flex-col justify-between md:[direction:ltr]">
                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C4E86D]">
                            {isLeft ? "Left Axis · Division" : "Right Axis · Division"}{" "}
                            {pillar.index}
                          </span>
                          <h3 className="mt-2 text-3xl font-bold tracking-tight text-white group-hover:text-[#C4E86D] transition-colors">
                            {pillar.title}
                          </h3>
                          <p className="mt-3 text-base leading-relaxed text-white/70">
                            {pillar.description}
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                          <a
                            href="#connect"
                            onClick={() => onSelectService(pillar.serviceId)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#C4E86D] hover:text-white transition-colors"
                          >
                            <span>Explore Pillar</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                          <span className="font-mono text-[11px] text-white/40">
                            IND · USA
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal3D>
            );
          })}
        </div>

        {/* Explore All Services Trigger (Highlighted when clicking Services) */}
        <div className="mt-12 flex flex-col items-center text-center">
          <button
            type="button"
            onClick={() => setShowAllServices((prev) => !prev)}
            className={`group inline-flex items-center gap-3 rounded-full border px-6 py-3 text-sm font-bold transition-all duration-300 cursor-pointer ${
              explorePrompted || showAllServices
                ? "border-[#C4E86D] bg-[#C4E86D] text-[#050705] shadow-[0_0_30px_rgba(196,232,109,0.3)]"
                : "border-white/20 bg-[#0B100C] text-white hover:border-[#C4E86D] hover:text-[#C4E86D]"
            }`}
          >
            <Sparkles className="h-4 w-4" />
            <span>
              {showAllServices ? "Hide Extra Services" : "Explore All Services"}
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${
                showAllServices ? "rotate-180" : ""
              }`}
            />
          </button>
          {explorePrompted && !showAllServices && (
            <p className="mt-2 font-mono text-xs text-[#C4E86D]">
              Click &ldquo;Explore All Services&rdquo; to reveal every capability
              one by one
            </p>
          )}
        </div>

        {/* Expanded Services Alternating Left & Right One-by-One */}
        {showAllServices && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {MORE_CAPABILITIES.map((cap, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <Reveal3D
                  key={cap.index}
                  direction={isLeft ? "left" : "right"}
                  delay={idx * 0.08}
                >
                  <a
                    href="#connect"
                    onClick={() => onSelectService(cap.title)}
                    className="group flex items-center justify-between rounded-2xl border border-white/12 bg-[#0B100C] px-5 py-4 transition-all duration-200 hover:border-[#C4E86D]/55 hover:bg-[#0E130E]"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="font-mono text-xs font-bold text-[#C4E86D] shrink-0">
                        {cap.index}
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-white truncate group-hover:text-[#C4E86D] transition-colors">
                        {cap.title}
                      </span>
                    </div>
                    <span className="ml-3 shrink-0 rounded-full bg-white/5 border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/65">
                      {cap.tag}
                    </span>
                  </a>
                </Reveal3D>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
