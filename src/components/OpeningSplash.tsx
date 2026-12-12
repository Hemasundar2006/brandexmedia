"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export function OpeningSplash() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReduced) {
      const id = setTimeout(() => setVisible(false), 0);
      return () => clearTimeout(id);
    }

    const timer = setTimeout(() => {
      setVisible(false);
    }, 1150);

    return () => clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="brandex-splash"
          initial={{ y: 0 }}
          exit={{
            y: "-105%",
            borderBottomLeftRadius: "3rem",
            borderBottomRightRadius: "3rem",
            transition: { duration: 0.65, ease: EASE },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050705] px-6 overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.9)]"
          aria-label="Brandex Media Opening"
        >
          {/* Ambient Emerald Center Glow */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.65, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 0.55 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="pointer-events-none absolute h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-[#0F5132] blur-[110px]"
          />

          {/* Clean Gold Logo Entrance */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="relative z-10"
          >
            <Image
              src="/images/brandex-gold-logo.png"
              alt="Brandex Media"
              width={360}
              height={152}
              priority
              className="h-24 sm:h-32 w-auto object-contain"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
