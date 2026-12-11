"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, Play, X } from "lucide-react";
import { CASE_STUDIES, type CaseStudy } from "@/data/portfolio";
import { Reveal3D } from "./MotionPrimitives";

const FILTERS: Array<"ALL" | "CREATORS" | "PRODUCTION" | "BRANDING"> = [
  "ALL",
  "CREATORS",
  "PRODUCTION",
  "BRANDING",
];

export function CaseStudiesSection() {
  const [filter, setFilter] = useState<
    "ALL" | "CREATORS" | "PRODUCTION" | "BRANDING"
  >("ALL");
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);

  const visibleStudies =
    filter === "ALL"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === filter);

  return (
    <section
      id="works"
      className="py-16 sm:py-24 px-4 sm:px-6 border-b border-white/10 bg-[#070A07] overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal3D direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C4E86D]">
                Selected Case Studies
              </p>
              <h2 className="mt-2 text-4xl sm:text-6xl font-bold tracking-tight text-white">
                Our <span className="text-[#C4E86D]">Work.</span>
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-all cursor-pointer ${
                      active
                        ? "border-[#C4E86D] bg-[#C4E86D] text-[#050705] font-bold"
                        : "border-white/15 bg-[#0B100C] text-white/75 hover:border-[#C4E86D]/50"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal3D>

        <div
          key={filter}
          className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {visibleStudies.map((study, idx) => (
            <Reveal3D
              key={study.id}
              direction={idx % 2 === 0 ? "left" : "right"}
              delay={(idx % 3) * 0.08}
            >
              <article
                onClick={() => setActiveStudy(study)}
                className="group cursor-pointer h-full flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0B100C] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C4E86D]/45 hover:shadow-[0_20px_40px_-20px_rgba(196,232,109,0.2)]"
              >
                {/* MOBILE VIEW ONLY: Full Media + Compact Translucent Black Overlay */}
                <div className="md:hidden relative h-[380px] w-full bg-black flex items-center justify-center">
                  {study.video ? (
                    <video
                      src={study.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <Image
                      src={study.image}
                      alt={study.title}
                      fill
                      sizes="100vw"
                      className="object-contain object-center"
                    />
                  )}

                  <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
                    <span className="rounded-full bg-[#C4E86D] px-3 py-1 text-[11px] font-bold text-[#050705]">
                      {study.badge}
                    </span>
                    {study.video && (
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/75 border border-white/20 text-[#C4E86D] backdrop-blur-md">
                        <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 z-10 rounded-2xl border border-white/12 bg-black/70 backdrop-blur-md p-3.5">
                    <div className="flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-white/60 truncate">
                          {study.client}
                        </p>
                        <h3 className="mt-0.5 text-base font-bold tracking-tight text-white">
                          {study.title}
                        </h3>
                        <p className="mt-0.5 text-[11px] leading-snug text-white/75 line-clamp-2">
                          {study.description}
                        </p>
                      </div>
                      <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#C4E86D]">
                        <span>View</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* DESKTOP VIEW */}
                <div className="hidden md:flex md:flex-col md:flex-1">
                  <div className="relative h-72 w-full overflow-hidden bg-black flex items-center justify-center">
                    {study.video ? (
                      <video
                        src={study.video}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <Image
                        src={study.image}
                        alt={study.title}
                        fill
                        sizes="(max-width: 1024px) 50vw, 33vw"
                        className="object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    )}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                      <span className="rounded-full bg-[#C4E86D] px-3 py-1 text-[11px] font-bold text-[#050705]">
                        {study.badge}
                      </span>
                      {study.video && (
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/75 border border-white/20 text-[#C4E86D] backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                          <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-white/55">
                        {study.client}
                      </p>
                      <h3 className="mt-2 text-xl font-bold tracking-tight text-white group-hover:text-[#C4E86D] transition-colors">
                        {study.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/70">
                        {study.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.12em] text-[#C4E86D]">
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                      {study.hasInstagram && (
                        <span className="inline-flex items-center gap-1 text-xs text-white/55">
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Instagram</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal3D>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {activeStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeStudy.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setActiveStudy(null)}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/15 bg-[#0B100C] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveStudy(null)}
              aria-label="Close case study"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/80 text-white border border-white/15 hover:bg-[#C4E86D] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative w-full max-h-[65vh] overflow-hidden bg-black flex items-center justify-center">
              {activeStudy.video ? (
                <video
                  src={activeStudy.video}
                  autoPlay
                  loop
                  playsInline
                  className="w-full max-h-[65vh] object-contain bg-black"
                />
              ) : (
                <Image
                  src={activeStudy.image}
                  alt={activeStudy.title}
                  width={900}
                  height={1125}
                  className="w-full h-auto max-h-[60vh] object-contain"
                />
              )}
            </div>
            <div className="p-6 sm:p-7">
              <span className="inline-block rounded-full bg-[#C4E86D] px-3 py-1 text-xs font-bold text-[#050705]">
                {activeStudy.badge}
              </span>
              <p className="mt-3 font-mono text-xs uppercase tracking-wider text-white/55">
                {activeStudy.client}
              </p>
              <h3 className="mt-1.5 text-2xl font-bold text-white">
                {activeStudy.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                {activeStudy.description}
              </p>
              <div className="mt-6 flex justify-end">
                <a
                  href="#connect"
                  onClick={() => setActiveStudy(null)}
                  className="rounded-full bg-[#C4E86D] px-5 py-2.5 text-xs font-bold text-[#050705] hover:bg-[#d8f38f] transition-colors"
                >
                  Start a Similar Project
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
