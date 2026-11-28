"use client";

import React, { useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface AccordionRowPreviewProps {
  number: string;
  title: string;
  description?: string;
  tags?: string[];
  initiallyExpanded?: boolean;
}

export function AccordionRowPreview({
  number = "01",
  title = "Mechanical & CAD Engineering",
  description = "Precision component design, sheet metal assemblies, structural FEA simulations, and GD&T drafting tailored for CNC & rapid prototyping manufacturing.",
  tags = ["SolidWorks", "ANSYS FEA", "DFM / DFA"],
  initiallyExpanded = false,
}: Partial<AccordionRowPreviewProps>) {
  const [isOpen, setIsOpen] = useState(initiallyExpanded);

  return (
    <div className="border-t border-[#E6E6E3] overflow-hidden first:border-t-0 py-1">
      <AnimatePresence mode="wait" initial={false}>
        {isOpen ? (
          /* EXPANDED STATE: Full Dark Card with Tilted Mockup Stack */
          <motion.div
            key="expanded"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="my-2 rounded-2xl bg-[#111111] text-white p-6 sm:p-8 shadow-lg"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              
              {/* Left side: number, title, description, tags */}
              <div className="space-y-4 max-w-xl">
                <div className="flex items-center justify-between lg:justify-start gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-[#0052FF] font-bold tracking-wider">
                      {number}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                      {title}
                    </h3>
                  </div>

                  {/* Mobile Close X */}
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="lg:hidden w-9 h-9 rounded-full border border-[#333333] bg-[#222222] flex items-center justify-center text-white"
                    aria-label="Close section"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm text-[#AAAAAA] leading-relaxed">
                  {description}
                </p>

                {tags && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-xs font-mono px-3 py-1 rounded-full bg-[#1E1E1E] text-[#DDDDDD] border border-[#333333]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Right side: tilted mockup stack + Desktop Close X */}
              <div className="flex items-center justify-between lg:justify-end gap-8 select-none">
                {/* 3D-effect Tilted Mockup Cards */}
                <div className="relative w-48 sm:w-56 h-32 flex items-center justify-center">
                  <motion.div
                    whileHover={{ rotate: -10, scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="absolute w-40 sm:w-44 h-24 bg-[#222222] border border-[#444444] rounded-xl -rotate-6 shadow-md flex flex-col justify-between p-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono text-[#0052FF] font-semibold">CAD / STEP</span>
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    </div>
                    <span className="text-[10px] font-mono text-[#888888] uppercase">[3D CAD Assembly Stack]</span>
                  </motion.div>

                  <motion.div
                    whileHover={{ rotate: 6, scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="absolute w-40 sm:w-44 h-24 bg-[#1A1A1A] border border-[#555555] rounded-xl rotate-4 shadow-xl flex flex-col justify-between p-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono text-[#AAAAAA] font-semibold">ASME Y14.5</span>
                      <span className="text-[8px] font-mono text-[#777777]">GD&T</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#EEEEEE] font-medium uppercase">[Fabrication Sheet Spec]</span>
                  </motion.div>
                </div>

                {/* Desktop Close X Button */}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="hidden lg:flex w-10 h-10 rounded-full border border-[#333333] bg-[#222222] hover:border-white hover:bg-[#333333] items-center justify-center text-white transition-all cursor-pointer shrink-0"
                  aria-label="Close accordion"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

            </div>
          </motion.div>
        ) : (
          /* COLLAPSED STATE: Minimal Clean Row with Arrow */
          <motion.div
            key="collapsed"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="w-full py-5 flex items-center justify-between text-left cursor-pointer group focus:outline-none"
              aria-expanded={false}
            >
              <div className="flex items-center gap-4 sm:gap-8">
                <span className="text-xs font-mono text-[#888888] tracking-wider transition-colors group-hover:text-[#0052FF]">
                  {number}
                </span>
                <span className="text-base sm:text-lg font-semibold text-[#111111] group-hover:text-black transition-colors">
                  {title}
                </span>
              </div>

              <div className="w-9 h-9 rounded-full border border-[#E6E6E3] flex items-center justify-center transition-all duration-200 group-hover:border-[#111111] group-hover:bg-black group-hover:text-white shrink-0">
                <ArrowUpRight className="w-4 h-4 text-[#555555] group-hover:text-white transition-colors" />
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
