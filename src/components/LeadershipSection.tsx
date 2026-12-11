"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { FOUNDERS } from "@/data/portfolio";
import { Reveal, Reveal3D } from "./MotionPrimitives";

const FAQS = [
  {
    q: "Where is BrandEx Media based and which markets do you serve?",
    a: "Our creative studio is headquartered in Visakhapatnam (Lawsons Bay Colony, Pedda Waltair), serving brands across India and the USA.",
  },
  {
    q: "What services do your three core pillars cover?",
    a: "Digital Marketing (Meta & Google Ads, SEO, funnels), Event Management (brand launches, creator summits, stage production), and Production Studio (product shoots, commercial ads, music videos, and Reels).",
  },
  {
    q: "How quickly can we kick off a shoot or campaign?",
    a: "Book a 15-minute discovery slot or send your brief to our WhatsApp desk—our team responds within 24 hours with a tailored scope and timeline.",
  },
];

export function LeadershipSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section
      id="about"
      className="py-16 sm:py-24 px-4 sm:px-6 border-b border-white/10 bg-[#070A07] overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C4E86D]">
                Leadership
              </p>
              <h2 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-white">
                The Minds Behind <span className="text-[#C4E86D]">BrandEx.</span>
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FOUNDERS.map((founder, idx) => {
            const initials = founder.name
              .split(" ")
              .map((n) => n[0])
              .join("");

            return (
              <Reveal3D
                key={founder.name}
                direction={idx % 2 === 0 ? "left" : "right"}
                delay={idx * 0.1}
              >
                <div className="group h-full flex flex-col sm:flex-row overflow-hidden rounded-3xl border border-white/12 bg-[#0B100C] transition-all duration-300 hover:border-[#C4E86D]/45 hover:shadow-[0_20px_40px_-20px_rgba(196,232,109,0.18)]">
                  {/* Compact Portrait Focusing on Face + Upper Torso */}
                  <div className="relative h-64 sm:h-auto sm:w-48 md:w-52 shrink-0 overflow-hidden bg-[#050705]">
                    {founder.image ? (
                      <Image
                        src={founder.image}
                        alt={founder.name}
                        fill
                        sizes="(max-width: 640px) 100vw, 220px"
                        className="object-cover object-[50%_22%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full min-h-[240px] w-full items-center justify-center bg-gradient-to-br from-[#C4E86D]/20 via-[#0B100C] to-[#050705] text-4xl font-bold tracking-wider text-[#C4E86D]">
                        {initials}
                      </div>
                    )}
                  </div>

                  {/* Founder Details */}
                  <div className="flex-1 flex flex-col justify-between p-6 sm:p-7">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#C4E86D]">
                        {founder.role}
                      </span>
                      <h3 className="mt-1.5 text-2xl font-bold text-white">
                        {founder.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-white/75">
                        {founder.specialty}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-white/70">
                        {founder.bio}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10">
                      <a
                        href="#connect"
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#C4E86D] hover:text-white transition-colors"
                      >
                        <span>Connect</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal3D>
            );
          })}
        </div>

        {/* Compact FAQ Block */}
        <div id="faq" className="mt-16 pt-12 border-t border-white/10">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C4E86D]">
              FAQ
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
              Common Questions
            </h3>
            <div className="mt-6 space-y-3">
              {FAQS.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-2xl border border-white/10 bg-[#0B100C] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-semibold text-white hover:text-[#C4E86D] transition-colors cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#C4E86D] transition-transform duration-200 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="px-5 pb-4 text-sm leading-relaxed text-white/70">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
