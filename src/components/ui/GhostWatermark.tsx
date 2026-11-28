"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface GhostWatermarkProps {
  text: string;
  className?: string;
  direction?: "left" | "right";
  isDark?: boolean;
}

export function GhostWatermark({
  text,
  className = "",
  direction = "left",
  isDark = false,
}: GhostWatermarkProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax horizontal movement based on direction
  const xMovement = direction === "left" ? ["5%", "-10%"] : ["-10%", "5%"];
  const x = useTransform(scrollYProgress, [0, 1], xMovement);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`absolute top-0 left-0 right-0 overflow-hidden pointer-events-none select-none z-0 ${className}`}
    >
      <motion.span
        style={{ x }}
        className={`ghost-watermark block text-[4.5rem] sm:text-[7rem] md:text-[10rem] lg:text-[12rem] font-black tracking-tighter leading-none whitespace-nowrap will-change-transform ${
          isDark ? "text-white/[0.03]" : "text-[#111111]/[0.038]"
        }`}
      >
        {text}
      </motion.span>
    </div>
  );
}
