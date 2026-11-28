"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Download, Send, Sparkles, Layers, Box, Cpu } from "lucide-react";
import { PillButton } from "@/components/ui/PillButton";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { NavCounterLink } from "@/components/ui/NavCounterLink";
import { TwoToneHeading } from "@/components/ui/TwoToneHeading";
import { GhostWatermark } from "@/components/ui/GhostWatermark";
import { ProjectCardPreview } from "@/components/ui/ProjectCardPreview";
import { AccordionRowPreview } from "@/components/ui/AccordionRowPreview";
import { TimelineRowPreview } from "@/components/ui/TimelineRowPreview";
import { FooterIdentityPill } from "@/components/ui/FooterIdentityPill";

export default function StyleGuidePage() {
  return (
    <div className="min-h-screen bg-subtle-cloud text-[#111111] px-6 py-12 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Header */}
        <header className="border-b border-[#E6E6E3] pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#888888] mb-2">
              <Layers className="w-4 h-4 text-[#0052FF]" />
              Phase 0 Checkpoint — Design Tokens & Component System
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#111111]">
              Design System & Style Guide
            </h1>
            <p className="text-sm md:text-base text-[#666666] mt-2 max-w-2xl font-normal">
              Reference-modeled layout grammar and motion tokens for the Mechanical Engineering
              &ldquo;Proof of Work&rdquo; portfolio.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/" className="btn-pill-secondary text-xs">
              View Home Placeholder
            </Link>
            <StatusBadge statusText="System Ready" />
          </div>
        </header>

        {/* Section 1: Color Tokens */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#E6E6E3] pb-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#888888]">
              01 / Color Palette & Surface Tokens
            </h2>
            <span className="text-xs font-mono text-[#AAAAAA]">Section 2.3 Spec</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            <div className="space-y-2">
              <div className="h-20 rounded-xl bg-[#F9F9F8] border border-[#E6E6E3] shadow-xs flex items-end p-2">
                <span className="text-[10px] font-mono text-[#888888]">#F9F9F8</span>
              </div>
              <p className="text-xs font-semibold text-[#111111]">Canvas</p>
              <p className="text-[11px] text-[#777777]">Subtle off-white base</p>
            </div>

            <div className="space-y-2">
              <div className="h-20 rounded-xl bg-[#F2F2F0] border border-[#E6E6E3] flex items-end p-2">
                <span className="text-[10px] font-mono text-[#888888]">#F2F2F0</span>
              </div>
              <p className="text-xs font-semibold text-[#111111]">Canvas Subtle</p>
              <p className="text-[11px] text-[#777777]">Pills & secondary cards</p>
            </div>

            <div className="space-y-2">
              <div className="h-20 rounded-xl bg-[#111111] flex items-end p-2">
                <span className="text-[10px] font-mono text-[#AAAAAA]">#111111</span>
              </div>
              <p className="text-xs font-semibold text-[#111111]">Ink Dark</p>
              <p className="text-[11px] text-[#777777]">Typography & primary CTA</p>
            </div>

            <div className="space-y-2">
              <div className="h-20 rounded-xl bg-[#555555] flex items-end p-2">
                <span className="text-[10px] font-mono text-white">#555555</span>
              </div>
              <p className="text-xs font-semibold text-[#111111]">Ink Muted</p>
              <p className="text-[11px] text-[#777777]">Secondary body copy</p>
            </div>

            <div className="space-y-2">
              <div className="h-20 rounded-xl bg-[#888888] flex items-end p-2">
                <span className="text-[10px] font-mono text-white">#888888</span>
              </div>
              <p className="text-xs font-semibold text-[#111111]">Ink Faint</p>
              <p className="text-[11px] text-[#777777]">Counters & brackets</p>
            </div>

            <div className="space-y-2">
              <div className="h-20 rounded-xl bg-[#0052FF] shadow-xs flex items-end p-2">
                <span className="text-[10px] font-mono text-white">#0052FF</span>
              </div>
              <p className="text-xs font-semibold text-[#111111]">Engineering Accent</p>
              <p className="text-[11px] text-[#777777]">Thumbnail badges only</p>
            </div>

            <div className="space-y-2">
              <div className="h-20 rounded-xl bg-[#10B981] flex items-end p-2">
                <span className="text-[10px] font-mono text-white">#10B981</span>
              </div>
              <p className="text-xs font-semibold text-[#111111]">Status Green</p>
              <p className="text-[11px] text-[#777777]">Availability pulse</p>
            </div>
          </div>
        </section>

        {/* Section 2: Signature Two-Tone Headline */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#E6E6E3] pb-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#888888]">
              02 / Signature Two-Tone Hero Typography
            </h2>
            <span className="text-xs font-mono text-[#AAAAAA]">Section 2.2 Spec</span>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-[#E6E6E3] space-y-4">
            <div className="text-xs font-mono text-[#888888] uppercase">
              Stroke (Outline) + Solid Fill Hero Name Treatment:
            </div>
            <TwoToneHeading
              strokeWord="ENGINEERING"
              fillWord="STUDENT"
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl"
            />
            <p className="text-xs text-[#777777] font-mono">
              Recreated via CSS <code className="bg-[#EAEAE8] px-1 py-0.5 rounded">-webkit-text-stroke</code> for crisp outlines at any screen scale.
            </p>
          </div>
        </section>

        {/* Section 3: Pill Buttons & Badges */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#E6E6E3] pb-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#888888]">
              03 / Pill Component Inventory
            </h2>
            <span className="text-xs font-mono text-[#AAAAAA]">Section 2.4 Spec</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Buttons Showcase */}
            <div className="p-6 rounded-2xl bg-white border border-[#E6E6E3] space-y-5">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#888888]">
                Interactive Buttons
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                <PillButton variant="primary" showArrow>
                  Let&apos;s Talk
                </PillButton>
                <PillButton variant="secondary" icon={<Download className="w-4 h-4" />}>
                  Download CV
                </PillButton>
                <PillButton variant="outline">
                  View All Work
                </PillButton>
              </div>
              <p className="text-xs text-[#777777]">
                Micro-interaction: hover scale (1.03x) with spring ease.
              </p>
            </div>

            {/* Badges & Identity */}
            <div className="p-6 rounded-2xl bg-white border border-[#E6E6E3] space-y-5">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#888888]">
                Status Badges & Identity Pills
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                <StatusBadge statusText="Available for New Project" />
                <StatusBadge statusText="Open for Opportunities" />
                <FooterIdentityPill name="CAD Engineer" role="SolidWorks & CFD" />
              </div>
              <p className="text-xs text-[#777777]">
                Status badge includes animated green pulse indicator.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Nav Link with Bracketed Counters */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#E6E6E3] pb-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#888888]">
              04 / Navigation Bar Simulation
            </h2>
            <span className="text-xs font-mono text-[#AAAAAA]">Section 2.1 & 3 Spec</span>
          </div>

          <div className="p-4 rounded-full bg-white/80 backdrop-blur-md border border-[#E6E6E3] flex items-center justify-between shadow-xs">
            <StatusBadge statusText="Available for Work" />

            <div className="hidden md:flex items-center gap-6">
              <NavCounterLink label="Projects" count="04" isActive />
              <NavCounterLink label="Leadership" count="03" />
              <NavCounterLink label="Bootcamps" count="02" />
              <NavCounterLink label="About" count="01" />
            </div>

            <PillButton variant="primary">
              Let&apos;s Talk
            </PillButton>
          </div>
        </section>

        {/* Section 5: Ghost Watermark Heading Behind Section Header */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#E6E6E3] pb-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#888888]">
              05 / Ghost Watermark & Section Title Hierarchy
            </h2>
            <span className="text-xs font-mono text-[#AAAAAA]">Section 2.1 & M4 Spec</span>
          </div>

          <div className="relative p-10 pt-16 rounded-2xl bg-white border border-[#E6E6E3] overflow-hidden min-h-[220px]">
            <GhostWatermark text="PORTFOLIO" className="top-2 left-6" />

            <div className="relative z-10 space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-[#0052FF] font-bold">/</span>
                <span className="text-xs font-mono uppercase tracking-widest text-[#111111] font-semibold">
                  SELECTED WORK
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-[#111111]">
                Mechanical Engineering Proof-of-Work
              </h3>
              <p className="text-xs md:text-sm text-[#666666] max-w-md">
                Watermark layer drifts on scroll while foreground section headers remain pin-sharp.
              </p>
            </div>
          </div>
        </section>

        {/* Section 6: Project Card Preview */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#E6E6E3] pb-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#888888]">
              06 / Project Card Component Structure
            </h2>
            <span className="text-xs font-mono text-[#AAAAAA]">Section 2.1 & 3 Spec</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ProjectCardPreview
              title="Formula Student Aerodynamics Package"
              category="CAD / CFD Analysis"
              tags={["SolidWorks", "ANSYS Fluent", "Carbon Fiber"]}
              placeholderText="Render / Physical Build Photo"
            />
            <ProjectCardPreview
              title="Autonomous Robotic Arm & Gripper"
              category="Machine Design"
              tags={["DFM / DFA", "FEA Stress Analysis", "3D Printing"]}
              placeholderText="CAD Model Preview [16:10]"
            />
          </div>
        </section>

        {/* Section 7: Accordion Preview ("What I Bring") */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#E6E6E3] pb-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#888888]">
              07 / &ldquo;What I Bring&rdquo; Accordion Row Structure
            </h2>
            <span className="text-xs font-mono text-[#AAAAAA]">Section 2.1 & 3 Spec</span>
          </div>

          <div className="rounded-2xl bg-white border border-[#E6E6E3] p-6 md:p-8">
            <div className="space-y-1">
              <AccordionRowPreview
                number="01"
                title="CAD & Mechanical Design"
                description="Complex 3D parametric modeling, sheet metal enclosure engineering, tolerance stack-up analysis, and production manufacturing drawings (GD&T)."
                tags={["SolidWorks CSWA/CSWP", "Sheet Metal", "FEA Structural", "DFM"]}
                initiallyExpanded={true}
              />
              <AccordionRowPreview
                number="02"
                title="Engineering Leadership & Operations"
                description="Cross-functional racing team leadership, budget allocation, technical recruitment, and competition project management."
                tags={["Formula Student", "Sprint Planning", "Vendor Sourcing"]}
                initiallyExpanded={false}
              />
              <AccordionRowPreview
                number="03"
                title="Visual Storytelling & Documentation"
                description="High-fidelity 3D rendering, competition media reels, and technical presentation drafting for sponsors and judges."
                tags={["KeyShot", "Technical Writing", "Media Production"]}
                initiallyExpanded={false}
              />
            </div>
          </div>
        </section>

        {/* Section 8: Timeline Row Preview (Dark Theme Section) */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#E6E6E3] pb-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#888888]">
              08 / Timeline Row Structure (Dark Full-Bleed Section)
            </h2>
            <span className="text-xs font-mono text-[#AAAAAA]">Section 2.1 & 2.3 Spec</span>
          </div>

          <div className="rounded-2xl bg-[#111111] text-white p-6 md:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[#888888] tracking-widest uppercase">
                / LEADERSHIP &amp; ORGANIZATIONAL ROLES
              </span>
              <span className="text-xs font-mono text-[#888888]">
                [X] years of experience
              </span>
            </div>

            <div className="space-y-1">
              <TimelineRowPreview
                role="Aerodynamics Team Lead"
                organization="Formula Student Racing Team"
                period="2024 — Present"
                impactSnippet="Supervised 12 engineers in front/rear wing development and CFD correlation tests."
              />
              <TimelineRowPreview
                role="Mechanical Design Specialist"
                organization="Kadry Group / Academic Lab"
                period="2023 — 2024"
                impactSnippet="Delivered 18 verified technical CAD packages and fabrication tooling."
              />
            </div>
          </div>
        </section>

        {/* Footer info */}
        <footer className="pt-8 border-t border-[#E6E6E3] flex flex-col sm:flex-row items-center justify-between text-xs text-[#888888] font-mono gap-4">
          <div>Next.js 16 (App Router) + Tailwind CSS v4 + Lucide Icons</div>
          <div>Phase 0 Ready for Checkpoint Review</div>
        </footer>
      </div>
    </div>
  );
}
