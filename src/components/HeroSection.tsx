"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HERO_METRICS, SERVICE_PILLARS } from "@/data/portfolio";

const Hero3DCanvas = dynamic(
  () => import("./Hero3DCanvas").then((mod) => mod.Hero3DCanvas),
  { ssr: false }
);

interface HeroSectionProps {
  onBookDemo: () => void;
  onExploreServices: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

function CountUpNumber({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;

    const target = parseFloat(value);
    const decimals = value.includes(".") ? value.split(".")[1].length : 0;

    if (prefersReduced || Number.isNaN(target)) {
      el.textContent = value;
      return;
    }

    const controls = animate(0, target, {
      duration: 1.5,
      ease: EASE,
      onUpdate: (latest) => {
        el.textContent =
          decimals > 0
            ? latest.toFixed(decimals)
            : Math.round(latest).toString();
      },
      onComplete: () => {
        el.textContent = value;
      },
    });

    return () => controls.stop();
  }, [inView, prefersReduced, value]);

  return <span ref={ref}>0</span>;
}

export function HeroSection({
  onBookDemo,
  onExploreServices,
}: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(35);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const cursorSpotlight = useMotionTemplate`radial-gradient(520px circle at ${smoothX}% ${smoothY}%, rgba(196, 232, 109, 0.22), rgba(27, 122, 77, 0.12) 40%, transparent 72%)`;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const heroRotateX = useTransform(scrollYProgress, [0, 1], [0, 10]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  const updateSpotlight = (clientX: number, clientY: number, el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    const xPct = ((clientX - rect.left) / rect.width) * 100;
    const yPct = ((clientY - rect.top) / rect.height) * 100;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    updateSpotlight(e.clientX, e.clientY, e.currentTarget);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    if (e.touches[0]) {
      updateSpotlight(
        e.touches[0].clientX,
        e.touches[0].clientY,
        e.currentTarget
      );
    }
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      onMouseMove={handleMouseMove}
      onTouchStart={handleTouchMove}
      onTouchMove={handleTouchMove}
      className="relative z-20 rounded-b-[2.25rem] sm:rounded-b-[3.5rem] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
      style={{
        background:
          "radial-gradient(110% 95% at 15% 15%, #1B7A4D 0%, #0F5132 38%, #072315 72%, #050705 100%)",
        perspective: "1200px",
      }}
    >
      {/* Live Cursor/Touch Spotlight */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ background: cursorSpotlight }}
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        />
      )}

      {/* Animated Ambient Emerald & Lime Studio Orbs */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, 36, -24, 0],
                y: [0, -28, 20, 0],
                scale: [1, 1.15, 0.95, 1],
              }
        }
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none -top-20 -left-16 absolute h-72 w-72 sm:h-[420px] sm:w-[420px] rounded-full bg-[#1B7A4D]/45 blur-[95px]"
      />

      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, -32, 24, 0],
                y: [0, 26, -18, 0],
                scale: [1, 1.2, 0.92, 1],
              }
        }
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none bottom-0 right-[-10%] absolute h-64 w-64 sm:h-[380px] sm:w-[380px] rounded-full bg-[#C4E86D]/18 blur-[100px]"
      />

      {/* Fine Radial-Masked Studio Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
      />

      {/* 3D Dot Wave Field Canvas */}
      {!prefersReduced && <Hero3DCanvas />}

      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                rotateX: heroRotateX,
                scale: heroScale,
                y: heroY,
                transformStyle: "preserve-3d",
              }
        }
        className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 pt-28 pb-12 sm:pt-36 sm:pb-16"
      >
        {/* Service Pillar Tag Row */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
          animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2.5 gap-y-1.5 text-xs sm:text-sm font-medium text-white/90 text-center sm:text-left"
        >
          {SERVICE_PILLARS.map((pillar, i) => (
            <React.Fragment key={pillar}>
              <a
                href="#service"
                onClick={onExploreServices}
                className="hover:text-[#C4E86D] transition-colors whitespace-nowrap"
              >
                {pillar}
              </a>
              {i < SERVICE_PILLARS.length - 1 && (
                <span className="text-white/40">·</span>
              )}
            </React.Fragment>
          ))}
        </motion.div>

        {/* Main Asymmetric Editorial Split */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-end text-center sm:text-left">
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 22 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C4E86D] mb-2.5">
              BRANDEX MEDIA
            </p>
            <h1 className="text-[2.35rem] sm:text-6xl lg:text-[4.5rem] font-bold tracking-[-0.03em] leading-[1.02] text-white">
              Building brands.
              <br />
              Creating stories.
            </h1>
          </motion.div>

          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 22 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: EASE }}
            className="lg:col-span-5 flex flex-col items-center sm:items-start gap-4 lg:pb-1"
          >
            <p className="text-base sm:text-xl font-semibold text-white leading-snug">
              Great brands should feel unforgettable.
            </p>
            <p className="text-sm leading-relaxed text-white/80 max-w-md">
              Creative Agency, Event Management &amp; Production Studio based in
              Visakhapatnam &amp; serving IND &amp; USA.
            </p>
            <div className="pt-1 flex flex-wrap items-center justify-center sm:justify-start gap-3">
              <button
                type="button"
                onClick={onBookDemo}
                className="group inline-flex items-center gap-2.5 rounded-full border border-transparent bg-white pl-4 pr-1.5 py-1.5 text-xs sm:text-sm font-semibold text-[#050705] transition-all duration-300 hover:border-white/25 hover:bg-black hover:text-white active:scale-[0.98] cursor-pointer"
              >
                <span>Book a Demo</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C4E86D] text-[#050705] transition-colors duration-300">
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </button>
              <a
                href="#connect"
                className="inline-flex items-center rounded-full border border-white/25 bg-black/25 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-black/40 transition-colors"
              >
                Let&apos;s connect
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom 4-Column Numbered Metrics Bar (#01 - #04) */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 22 }}
          animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24, ease: EASE }}
          className="mt-10 sm:mt-14 pt-7 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-8"
        >
          {HERO_METRICS.map((m, idx) => (
            <div
              key={m.label}
              className="flex flex-col items-center sm:items-start text-center sm:text-left rounded-2xl bg-black/25 border border-white/10 p-3.5 sm:p-0 sm:bg-transparent sm:border-0"
            >
              <span className="font-mono text-[11px] font-semibold text-[#C4E86D]">
                #0{idx + 1}
              </span>
              <div className="mt-1 flex items-baseline gap-0.5">
                <span className="text-2xl sm:text-3xl font-bold tracking-tight text-white tabular-nums">
                  <CountUpNumber value={m.value} />
                </span>
                <span className="text-xl sm:text-2xl font-bold text-[#C4E86D]">
                  {m.suffix}
                </span>
              </div>
              <p className="mt-0.5 text-xs sm:text-sm text-white/75">
                {m.label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
