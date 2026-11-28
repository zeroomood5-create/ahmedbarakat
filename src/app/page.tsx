"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  ArrowUpRight, 
  ArrowDown, 
  Download, 
  Mail, 
  Menu, 
  X,
  Award
} from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { NavCounterLink } from "@/components/ui/NavCounterLink";
import { TwoToneHeading } from "@/components/ui/TwoToneHeading";
import { GhostWatermark } from "@/components/ui/GhostWatermark";
import { FooterIdentityPill } from "@/components/ui/FooterIdentityPill";
import { CinematicPortrait } from "@/components/ui/CinematicPortrait";
import { ProjectGallery } from "@/components/ui/ProjectGallery";
import { CompetencySection, LeadershipSection } from "@/components/ui/PortfolioSections";
import { CertificateSection } from "@/components/ui/CertificateSection";
import { certificates } from "@/data/certificates";
import { projects } from "@/data/projects";

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-subtle-cloud text-[#111111] flex flex-col selection:bg-[#111111] selection:text-white">
      
      <CinematicPortrait />

      {/* ========================================================================= */}
      {/* 1. STICKY / TOP NAV */}
      {/* ========================================================================= */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="sticky top-0 z-50 w-full px-4 sm:px-8 md:px-12 pt-4 pb-2 backdrop-blur-md bg-[#F9F9F8]/80 transition-all"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Left: Status Badge */}
          <div className="flex items-center">
            <StatusBadge quiet statusText="Open to mechanical design roles" />
          </div>

          {/* Center: Nav links with bracketed counters (Desktop) */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-6 bg-white/90 border border-[#E6E6E3] px-6 py-2 rounded-full shadow-xs">
            <NavCounterLink label="Projects" count={String(projects.length).padStart(2, "0")} href="#work" isActive />
            <NavCounterLink label="Skills" count="04" href="#competencies" />
            <NavCounterLink label="Certificates" count={certificates.length} href="#certificates" />
            <NavCounterLink label="Experience" count="04" href="#experience" />
            <NavCounterLink label="Contact" count="01" href="#contact" />
          </nav>

          {/* Right: CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="#contact" className="btn-pill-primary text-xs sm:text-sm">
              Let&apos;s Talk <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full border border-[#E6E6E3] bg-white text-[#111111]"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
              aria-controls={mobileMenuOpen ? "mobile-navigation" : undefined}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            id="mobile-navigation"
            className="lg:hidden mt-3 p-4 bg-white border border-[#E6E6E3] rounded-2xl shadow-lg flex flex-col gap-3"
          >
            <a href="#work" onClick={() => setMobileMenuOpen(false)} className="flex justify-between py-2 border-b border-[#F2F2F0] text-sm font-medium">
              <span>Selected Work</span>
              <span className="text-xs text-[#888888] font-mono">{String(projects.length).padStart(2, "0")}</span>
            </a>
            <a href="#competencies" onClick={() => setMobileMenuOpen(false)} className="flex justify-between py-2 border-b border-[#F2F2F0] text-sm font-medium">
              <span>Core Competencies</span>
              <span className="text-xs text-[#888888] font-mono">[04]</span>
            </a>
            <a href="#certificates" onClick={() => setMobileMenuOpen(false)} className="border-b border-[#F2F2F0] py-2 text-sm font-medium">Certificates</a>
            <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="flex justify-between py-2 border-b border-[#F2F2F0] text-sm font-medium">
              <span>Experience &amp; Leadership</span>
              <span className="text-xs text-[#888888] font-mono">[04]</span>
            </a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="btn-pill-primary text-center mt-2">
              Let&apos;s Talk
            </a>
          </motion.div>
        )}
      </motion.header>

      {/* ========================================================================= */}
      {/* 2. HERO SECTION */}
      {/* ========================================================================= */}
      <section className="relative pt-8 pb-16 md:pt-16 md:pb-28 px-4 sm:px-8 md:px-12 overflow-hidden border-b border-[#E6E6E3]/60">
        <div className="max-w-7xl mx-auto flex flex-col">
          
          {/* Top Hero: Two-Tone Giant Name (Animated Mask Reveal) */}
          <div className="w-full text-center sm:text-left">
            <TwoToneHeading
              strokeWord="AHMED"
              fillWord="BARAKAT"
              className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] tracking-tighter"
            />
          </div>

          {/* Middle & Lower Hero: Interactive Portrait + Bio Copy + Social Column */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-8 md:mt-12">
            
            {/* Left Column: Role & Bio with Smooth Entrance */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 max-w-2xl space-y-6 text-left order-2 lg:order-1"
            >
              <div className="space-y-2">
                <div className="text-xs font-mono tracking-widest text-[#0052FF] font-bold uppercase flex items-center gap-2">
                  <span>/ MECHATRONICS ENGINEERING TECHNOLOGY</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#111111] tracking-tight">
                  Mechanical Design &amp; SOLIDWORKS
                </h2>
              </div>
              
              <p className="text-sm sm:text-base text-[#555555] leading-relaxed font-normal">
                Mechatronics Engineering Technology student at ECCAT, Suez Canal University. I design mechanical assemblies, from a competition robot with removable parts to a hybrid mixer and ball mill. I hold the SOLIDWORKS Professional certification and lead aerodynamics for SCU Racing.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a href="#work" className="btn-pill-primary">
                  Explore Work <ArrowDown className="w-4 h-4" />
                </a>
                <a href="/Ahmed-Barakat-Mechanical-Design-Portfolio.pdf" download className="btn-pill-secondary">
                  <Download className="w-4 h-4" /> Download portfolio (PDF)
                </a>
              </div>
            </motion.div>

            {/* Right Column: Social Pills Column */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 flex flex-wrap lg:flex-col justify-start lg:justify-end items-stretch gap-2.5 order-3"
            >
              <a
                href="https://www.linkedin.com/in/ahmedbarakateg/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between px-4 py-2.5 rounded-full bg-white border border-[#E6E6E3] hover:border-[#111111] hover:shadow-xs transition-all text-xs font-medium text-[#222222]"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4 fill-current text-[#0052FF]" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
                  </svg>
                  LinkedIn Profile
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#888888]" />
              </a>

              <a
                href="mailto:ahmedbarakateg@gmail.com"
                className="flex items-center justify-between px-4 py-2.5 rounded-full bg-white border border-[#E6E6E3] hover:border-[#111111] hover:shadow-xs transition-all text-xs font-medium text-[#222222]"
              >
                <span className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#111111]" /> Email Contact
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#888888]" />
              </a>

              <a
                href="#certificates"
                className="flex items-center justify-between px-4 py-2.5 rounded-full bg-white border border-[#E6E6E3] hover:border-[#111111] hover:shadow-xs transition-all text-xs font-medium text-[#222222]"
              >
                <span className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#0052FF]" /> Certificates
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#888888]" />
              </a>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. SELECTED WORK / PORTFOLIO GRID */}
      {/* ========================================================================= */}
      <section id="work" aria-labelledby="case-studies-title" className="relative overflow-hidden border-b border-[#E6E6E3]/60 px-4 py-16 sm:px-8 md:px-12 md:py-20">
        <GhostWatermark text="PORTFOLIO" direction="left" className="top-4 left-6" />
        <div className="relative z-10 mx-auto max-w-7xl space-y-6">
          <h2 id="case-studies-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">Selected Projects</h2>
          <ProjectGallery />
        </div>
      </section>

      <CompetencySection />
      <CertificateSection />
      <LeadershipSection />

      <section id="contact" className="relative py-24 px-4 sm:px-8 md:px-12 overflow-hidden bg-white border-b border-[#E6E6E3]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto text-center space-y-8"
        >
          
          <div className="flex justify-center">
            <StatusBadge statusText="Open to mechanical design roles" />
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#111111] uppercase leading-tight">
            Get in touch
          </h2>

          <p className="text-base sm:text-lg text-[#555555] max-w-xl mx-auto font-normal leading-relaxed">
            I’m looking for a mechanical design role where I can develop CAD assemblies, prepare drawings, and work with a team through prototyping. 

          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a href="https://www.linkedin.com/in/ahmedbarakateg/" target="_blank" rel="noreferrer" className="btn-pill-primary text-sm sm:text-base px-8 py-3">
              <Mail className="w-4 h-4" /> Connect via LinkedIn
            </a>
            <a href="/ahmed-barakat-cv.pdf" download className="btn-pill-secondary text-sm sm:text-base px-8 py-3">
              <Download className="w-4 h-4" /> Download Official CV [PDF]
            </a>
          </div>

          <div className="pt-8">
            <span className="text-[11px] font-mono text-[#888888]">
              Ahmed Barakat • Mechanical Engineering Portfolio • Suez Canal University / Kadry Group
            </span>
          </div>

        </motion.div>
      </section>

      {/* ========================================================================= */}
      {/* 7. FOOTER */}
      {/* ========================================================================= */}
      <footer className="w-full py-8 px-4 sm:px-8 md:px-12 bg-[#F9F9F8]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Identity Pill */}
          <FooterIdentityPill
            name="Ahmed Barakat"
            role="Mechatronics Engineering Technology"
            avatarText="AB"
          />

          {/* Social Links Row */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com/in/ahmedbarakateg/"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-1.5 rounded-full bg-white border border-[#E6E6E3] hover:border-[#111111] text-xs font-medium text-[#444444] transition-colors"
            >
              LinkedIn
            </a>
          </div>

          {/* Copyright */}
          <div className="text-xs font-mono text-[#888888]">
            &copy; 2026 Ahmed Barakat. All Rights Reserved.
          </div>

        </div>
      </footer>

    </div>
  );
}
