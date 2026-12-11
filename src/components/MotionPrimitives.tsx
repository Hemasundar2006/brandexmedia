"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 30,
  className = "",
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: "some", margin: "0px 0px -80px 0px" }}
      transition={{
        duration: 0.7,
        delay,
        ease: EASE_EDITORIAL,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface Reveal3DProps {
  children: React.ReactNode;
  direction?: "left" | "right" | "up";
  delay?: number;
  className?: string;
}

export function Reveal3D({
  children,
  direction = "left",
  delay = 0,
  className = "",
}: Reveal3DProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const subtleTilt = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    direction === "left"
      ? [4, 0, -2]
      : direction === "right"
      ? [-4, 0, 2]
      : [0, 0, 0]
  );

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initialX = direction === "left" ? -64 : direction === "right" ? 64 : 0;
  const initialY = direction === "up" ? 40 : 20;
  const initialRotateY =
    direction === "left" ? 12 : direction === "right" ? -12 : 0;

  return (
    <div ref={ref} style={{ perspective: "1200px" }} className={className}>
      <motion.div
        initial={{
          opacity: 0,
          x: initialX,
          y: initialY,
          rotateY: initialRotateY,
          rotateX: 6,
          scale: 0.96,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
          y: 0,
          rotateY: 0,
          rotateX: 0,
          scale: 1,
        }}
        viewport={{ once: false, amount: "some", margin: "0px 0px -30px 0px" }}
        transition={{
          duration: 0.78,
          delay,
          ease: EASE_EDITORIAL,
        }}
        style={{ rotateY: subtleTilt, transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.06,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE_EDITORIAL,
    },
  },
};

export function StaggerGrid({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: "some", margin: "0px 0px -80px 0px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}
