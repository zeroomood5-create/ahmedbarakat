import { BadgeCheck, Play } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) return {};
  return { title: `${project.title} | Ahmed Barakat`, description: project.summary };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen bg-subtle-cloud px-4 pb-16 pt-6 text-[#111111] sm:px-8 sm:pt-10">
      <article className="mx-auto max-w-5xl">
        <Link href="/#work" className="btn-pill-secondary"><ArrowLeft size={16} /> All case studies</Link>
        <header className="my-7 sm:my-10">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#0052C9]">{project.context}</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-6xl">{project.title}</h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#444444] sm:text-lg">{project.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Project skills">
            {project.tags.map(tag => <li key={tag} className="rounded-full border border-[#ddd] bg-white px-3 py-1 text-xs text-[#333]">{tag}</li>)}
          </ul>
        </header>
        {project.cover && (
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-[#e2e2e0] bg-[#e7ebee]">
            <Image src={project.cover.src} alt={project.cover.alt} fill sizes="(max-width: 1060px) 94vw, 1024px" className="object-contain" />
          </div>
        )}
        <div className="mt-7 grid gap-4">
          {project.sections.map(section => (
            <section key={section.heading} className="rounded-2xl border border-[#e2e2e0] bg-white px-5 py-4 sm:px-7 sm:py-6">
              <h2 className="text-xl font-bold">{section.heading}</h2>
              <p className="mt-2 max-w-3xl leading-relaxed text-[#444444]">{section.text}</p>
            </section>
          ))}
        </div>
        {project.evidence?.map(image => (
          <figure key={image.src} className="mt-7">
            <div className="relative aspect-video overflow-hidden rounded-2xl border border-[#e2e2e0] bg-[#e7ebee]">
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 1060px) 94vw, 1024px" className="object-contain" />
            </div>
            <figcaption className="mt-2 text-sm text-[#555555]">{image.caption}</figcaption>
          </figure>
        ))}
        {project.demo && <a href={project.demo} className="credential-action"><Play size={15} /> Play chapter one</a>}
        {project.resource && <a className="mt-6 inline-block text-sm font-semibold text-[#0052C9] underline" href={project.resource.href}>{project.resource.label}</a>}
        {project.certificate && <a className="credential-action" href={`/certificates/${project.certificate.id}.webp`}><BadgeCheck size={17} />{project.certificate.label}</a>}
      </article>
    </main>
  );
}
