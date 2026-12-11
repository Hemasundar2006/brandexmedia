"use client";

import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { PRICING_PLANS } from "@/data/portfolio";
import { Reveal3D } from "./MotionPrimitives";

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="py-16 sm:py-24 px-4 sm:px-6 border-b border-white/10 bg-[#070A07] overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal3D direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C4E86D]">
                Pricing Details
              </p>
              <h2 className="mt-2 text-4xl sm:text-5xl font-bold tracking-tight text-white">
                Transparent <span className="text-[#C4E86D]">Packages.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-white/70 leading-relaxed">
              Flexible retainers and studio sprints engineered for high-growth
              brands across India and the USA.
            </p>
          </div>
        </Reveal3D>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PRICING_PLANS.map((plan, idx) => (
            <Reveal3D
              key={plan.id}
              direction={idx % 2 === 0 ? "left" : "right"}
              delay={idx * 0.1}
            >
              <div
                className={`h-full flex flex-col justify-between rounded-3xl border p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                  plan.highlighted
                    ? "border-[#C4E86D]/60 bg-[#0F5132]/20 shadow-[0_24px_60px_-20px_rgba(196,232,109,0.2)]"
                    : "border-white/12 bg-[#0B100C] hover:border-[#C4E86D]/45"
                }`}
              >
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C4E86D]">
                    {plan.tier}
                  </span>
                  <h3 className="mt-2 text-2xl font-bold text-white">
                    {plan.name}
                  </h3>
                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="text-4xl font-bold tracking-tight text-white">
                      {plan.price}
                    </span>
                    <span className="font-mono text-xs text-white/55">
                      {plan.cadence}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">
                    {plan.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-white/85"
                      >
                        <Check className="h-4 w-4 text-[#C4E86D] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <a
                    href="#connect"
                    onClick={() => onSelectPlan(plan.name)}
                    className={`group w-full inline-flex items-center justify-center gap-2 rounded-full border py-3 text-sm font-bold transition-all duration-300 ${
                      plan.highlighted
                        ? "border-transparent bg-[#C4E86D] text-[#050705] hover:border-white/25 hover:bg-black hover:text-white"
                        : "border-white/15 bg-[#050705] text-white hover:border-[#C4E86D] hover:text-[#C4E86D]"
                    }`}
                  >
                    <span>Select Package</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </Reveal3D>
          ))}
        </div>
      </div>
    </section>
  );
}
