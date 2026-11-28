import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { InteractiveHeroPortrait } from "@/components/ui/InteractiveHeroPortrait";
import styles from "./preview.module.css";

export const metadata: Metadata = {
  title: "Ahmed Barakat | Engineering Portfolio Preview",
  description: "Selected work in mechanical design, industrial monitoring, and Formula Student aerodynamics.",
  robots: { index: false, follow: false },
};

const projects = [
  {
    title: "Smart Motor Health Monitoring",
    field: "Industrial IoT",
    image: "/work/motor-cad.webp",
    alt: "CAD model of the industrial motor and monitoring enclosure",
    description: "A retrofit prototype for monitoring existing industrial motors.",
    contribution: "I designed the mechanical enclosure and planned where the vibration, temperature, current, and speed sensors would sit. The team built a proof of concept with edge sensing and an IoT dashboard.",
    detailImage: "/work/motor-prototype.webp",
    detailAlt: "Physical prototype of the motor monitoring assembly",
    caption: "Physical proof of concept",
  },
  {
    title: "Formula Student Aerodynamics",
    field: "Vehicle design",
    image: "/work/formula-assembly.webp",
    alt: "CAD render of the Formula Student car, showing the body and rear wing",
    description: "Aerodynamic package and bodywork for the SCU Racing Team car.",
    contribution: "I led the aerodynamic component geometry, airfoil selection, and rear-wing structural layout. I also ran a SolidWorks session on modeling Formula Student bodywork.",
    detailImage: "/work/formula-aero.webp",
    detailAlt: "CAD views of the bodywork and rear-wing assembly",
    caption: "Bodywork and rear-wing geometry",
  },
];

export default function PortfolioPreview() {
  return (
    <div className={styles.page} id="top">
      <header className={styles.header}>
        <div className={styles.wrap}>
          <a href="#top" className={styles.brand}><span aria-hidden="true">AB</span> Ahmed Barakat</a>
          <nav aria-label="Portfolio">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className={styles.topCv} href="/ahmed-barakat-cv.pdf" download>CV <Download size={15} aria-hidden="true" /></a>
        </div>
      </header>

      <main>
        <section className={`${styles.wrap} ${styles.hero}`} aria-labelledby="intro">
          <div className={styles.intro}>
            <p className={styles.label}><span className={styles.dot} /> Engineering Portfolio</p>
            <h1 id="intro"><span>Ahmed</span> Barakat</h1>
            <p className={styles.lead}>Mechanical design, industrial monitoring, and vehicle aerodynamics.</p>
            <p className={styles.student}>Mechatronics Engineering Technology · ECCAT, Suez Canal University · Expected 2027</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#work">View projects <ArrowDown size={17} aria-hidden="true" /></a>
              <a className={styles.secondary} href="/ahmed-barakat-cv.pdf" download>Download CV <Download size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <div className={styles.portrait}>
            <InteractiveHeroPortrait src="/ahmed-portrait-cutout.png" alt="Ahmed Barakat in a navy suit" />
          </div>
        </section>

        <section id="work" className={`${styles.wrap} ${styles.work}`} aria-labelledby="work-title">
          <div className={styles.heading}>
            <h2 id="work-title">Selected work</h2>
            <p>Industrial IoT and vehicle design</p>
          </div>
          <div className={styles.projects}>
            {projects.map(project => (
              <article className={styles.card} key={project.title}>
                <div className={styles.cover}>
                  <Image src={project.image} alt={project.alt} fill sizes="(max-width: 680px) 94vw, (max-width: 1250px) 46vw, 560px" />
                </div>
                <div className={styles.cardBody}>
                  <p className={styles.label}>{project.field}</p>
                  <h3>{project.title}</h3>
                  <p className={styles.description}>{project.description}</p>
                  <details className={styles.details}>
                    <summary>View case study <ArrowDown size={15} aria-hidden="true" /></summary>
                    <p>{project.contribution}</p>
                    <figure>
                      <Image src={project.detailImage} alt={project.detailAlt} fill sizes="(max-width: 680px) 88vw, (max-width: 1250px) 42vw, 510px" />
                    </figure>
                    <p className={styles.caption}>{project.caption}</p>
                  </details>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className={styles.dark} aria-labelledby="experience-title">
          <div className={styles.wrap}>
            <div className={styles.heading}><h2 id="experience-title">Experience</h2></div>
            <div className={styles.roles}>
              <div className={styles.role}><h3>SCU Racing Team</h3><p>Aerodynamics Lead</p></div>
              <div className={styles.role}><h3>Eccatronics</h3><p>Mechanical Design Head</p></div>
              <div className={styles.role}><h3>Dassault Systèmes</h3><p>Certified SOLIDWORKS Professional</p></div>
            </div>
          </div>
        </section>
        <footer id="contact" className={`${styles.wrap} ${styles.footer}`}>
          <h2>Get in touch</h2>
          <a className={styles.secondary} href="https://www.linkedin.com/in/ahmedbarakateg/">LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
        </footer>
      </main>
    </div>
  );
}
