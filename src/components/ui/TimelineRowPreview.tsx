"use client";

import React from "react";
import { motion } from "framer-motion";

interface TimelineRowPreviewProps {
  role: string;
  organization: string;
  period: string;
  impactSnippet?: string;
  index?: number;
}

export function TimelineRowPreview({
  role = "Aerodynamics Team Lead",
  organization = "Formula Student Racing Team",
  period = "2024 — Present",
  impactSnippet = "Led design and CFD optimization for front wing and sidepods, reducing drag by 14%.",
  index = 0,
}: Partial<TimelineRowPreviewProps>) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.55,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group border-t border-[#262626] py-6 px-3 rounded-xl transition-all duration-250 hover:bg-white/[0.04]"
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
        <div className="flex flex-col">
          <h4 className="text-base sm:text-lg font-semibold text-white tracking-tight group-hover:text-blue-400 transition-colors">
            {role}
          </h4>
          <span className="text-sm text-[#AAAAAA] font-normal mt-0.5">
            {organization}
          </span>
        </div>
        <div className="text-xs sm:text-sm font-mono text-[#777777] group-hover:text-[#AAAAAA] sm:text-right shrink-0 transition-colors">
          {period}
        </div>
      </div>
      {impactSnippet && (
        <p className="text-xs sm:text-sm text-[#888888] mt-2.5 font-light leading-relaxed max-w-2xl group-hover:text-[#BBBBBB] transition-colors">
          {impactSnippet}
        </p>
      )}
    </motion.div>
  );
}
