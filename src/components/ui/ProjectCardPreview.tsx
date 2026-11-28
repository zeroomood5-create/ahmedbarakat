"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

interface ProjectCardPreviewProps {
  title: string;
  category: string;
  tags: string[];
  placeholderText?: string;
  image?: { src: string; alt: string };
  index?: number;
}

export function ProjectCardPreview({
  title = "Formula Student Aerodynamics Package",
  category = "CAD / CFD Analysis",
  tags = ["SolidWorks", "CFD Ansys", "Fabricated & Tested"],
  placeholderText = "CAD Render Placeholder [16:10]",
  image,
  index = 0,
}: Partial<ProjectCardPreviewProps>) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay: index * 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={reduceMotion ? undefined : { y: -3 }}
      className="group relative flex flex-col bg-white rounded-2xl border border-[#E6E6E3] overflow-hidden p-3.5 transition-all duration-300 hover:shadow-lg hover:border-[#111111]"
    >
      {/* Thumbnail Container */}
      <div className="relative aspect-[16/10] w-full rounded-xl bg-[#EAEAE8] flex items-center justify-center overflow-hidden">
        {/* Animated Inner Thumbnail Scale */}
        <motion.div
          className="w-full h-full flex items-center justify-center p-6"
          whileHover={reduceMotion ? undefined : { scale: 1.025 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {image ? (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 767px) calc(100vw - 64px), (max-width: 1320px) 45vw, 590px"
              className="object-contain"
            />
          ) : (
            <div className="text-xs text-[#777777] font-mono tracking-wide uppercase px-4 py-2 border border-dashed border-[#CCCCCC] rounded-lg bg-white/70 backdrop-blur-xs text-center shadow-xs">
              {placeholderText}
            </div>
          )}
        </motion.div>

        {image && (
          <a
            href={image.src}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open full-size image for ${title}`}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#111111] text-white flex items-center justify-center opacity-100 md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF] transition-opacity duration-200 shadow-md"
          >
            <ArrowUpRight aria-hidden="true" className="w-5 h-5" />
          </a>
        )}

        {/* Engineering Accent Badge on thumbnail */}
        <div className="absolute bottom-3 left-3 bg-[#0052FF] text-white text-[10px] font-mono font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-sm shadow-xs">
          ENG-{String(index + 1).padStart(2, "0")}
        </div>
      </div>

      {/* Info Row */}
      <div className="pt-4 pb-1 px-1 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-[#888888] uppercase tracking-wider font-medium">
            {category}
          </span>
        </div>
        
        <h3 className="text-base font-bold text-[#111111] tracking-tight group-hover:text-[#0052FF] transition-colors">
          {title}
        </h3>

        {/* Tag pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#F2F2F0] text-[#444444] border border-[#E8E8E5] transition-colors group-hover:border-[#DDDDDA]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
