"use client";

import React from "react";
import { motion } from "framer-motion";

interface TwoToneHeadingProps {
  strokeWord: string;
  fillWord: string;
  className?: string;
  tag?: "h1" | "h2" | "div";
}

export function TwoToneHeading({
  strokeWord,
  fillWord,
  className = "",
  tag = "h1",
}: TwoToneHeadingProps) {
  const Tag = tag;

  return (
    <Tag
      className={`font-black uppercase tracking-tighter leading-[0.9] flex flex-wrap items-baseline gap-x-3 md:gap-x-5 select-none ${className}`}
    >
      {/* Stroke Word Mask Reveal */}
      <span className="inline-block overflow-hidden py-1">
        <motion.span
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{
            duration: 0.85,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.1,
          }}
          className="inline-block text-stroke-ink tracking-tight"
        >
          {strokeWord}
        </motion.span>
      </span>

      {/* Fill Word Mask Reveal */}
      <span className="inline-block overflow-hidden py-1">
        <motion.span
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{
            duration: 0.85,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.22,
          }}
          className="inline-block text-[#111111] tracking-tight"
        >
          {fillWord}
        </motion.span>
      </span>
    </Tag>
  );
}
