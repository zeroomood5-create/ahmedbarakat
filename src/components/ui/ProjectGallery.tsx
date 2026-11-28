"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { categories, projects, type Category } from "@/data/projects";

const filters = ["All", ...categories] as const;
const activeClass = "bg-[#111111] text-white border-[#111111]";
const inactiveClass = "bg-white text-[#444444] border-[#dedede] hover:border-[#111111]";

export function ProjectGallery() {
  const [filter, setFilter] = useState<Category | "All">("All");
  const visibleProjects = filter === "All" ? projects : projects.filter(project => project.category === filter);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Filter case studies" className="flex flex-wrap gap-2">
          {filters.map(option => (
            <button
              key={option}
              type="button"
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
              className={`min-h-10 rounded-full border px-4 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF] ${filter === option ? activeClass : inactiveClass}`}
            >
              {option}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="text-sm text-[#595959]">{visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {visibleProjects.map(project => (
          <article key={project.slug} className="rounded-2xl border border-[#e1e1de] bg-white transition-shadow hover:shadow-md">
            <Link href={`/projects/${project.slug}`} aria-label={`View project: ${project.title}`} className="group block h-full rounded-2xl p-3.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0052FF]">
              {project.cover && (
                <div className="relative aspect-video overflow-hidden rounded-xl bg-[#e7ebee]">
                  <Image src={project.cover.src} alt={project.cover.alt} fill sizes="(max-width: 767px) 90vw, (max-width: 1350px) 46vw, 610px" className="object-contain transition-transform duration-300 motion-safe:group-hover:scale-[1.025]" />
                </div>
              )}
              <div className="flex items-start justify-between gap-4 px-1 py-3">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0052C9]">{project.category}</p>
                  <h3 className="mt-1 text-lg font-bold tracking-tight text-[#111111]">{project.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#555555]">{project.summary}</p>
                </div>
                <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full border border-[#e2e2e0] group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-white">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
