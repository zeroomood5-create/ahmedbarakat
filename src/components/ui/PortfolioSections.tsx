import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Cpu, DraftingCompass, Gauge } from "lucide-react";

const skills = [
  {
    title: "Mechanical CAD & fabrication",
    description: "Model parts and assemblies, study their motion, and prepare manufacturing drawings. Hands-on work includes laser cutting and CNC fabrication.",
    image: "/work/v6-front.webp",
    imageAlt: "V6 engine assembly modeled in SOLIDWORKS",
    icon: DraftingCompass,
    label: "V6 engine motion study",
    href: "/projects/v6-engine-cad",
    credential: { id: "cswp", label: "SOLIDWORKS Professional certificate" },
  },
  {
    title: "Aerodynamic component design",
    description: "Select airfoils and design bodywork and wing geometry around the vehicle layout.",
    image: "/work/formula-aero.webp",
    imageAlt: "Formula Student bodywork and rear-wing CAD",
    icon: Gauge,
    label: "Formula Student aero package",
    href: "/projects/formula-student-aerodynamics",
  },
  {
    title: "Sensor integration & prototyping",
    description: "Design sensor mounts and enclosures, then bring components together in a working test bench.",
    image: "/work/motor-prototype.webp",
    imageAlt: "Motor monitoring test bench and enclosure",
    icon: Cpu,
    label: "Motor monitoring prototype",
    href: "/projects/smart-motor-monitoring",
  },
  {
    title: "Machine design & documentation",
    description: "Develop machine layouts, document parts and assemblies, and prepare designs for fabrication quotations.",
    image: "/work/hig-chamber.webp",
    imageAlt: "Open mixing chamber in the hybrid grinder assembly",
    icon: DraftingCompass,
    label: "Hybrid mixer and ball mill",
    href: "/projects/hybrid-mixer-ball-mill",
  },
];

type Journey = {
  team: string;
  description: string;
  materials?: { caption: string; href: string; image?: string }[];
  steps: {
    role: string;
    date: string;
    achievements: string[];
    resource?: { href: string; label: string };
    proof?: { id: string; label: string };
  }[];
};

const journeys: Journey[] = [
  {
    team: "Eccatronics",
    description: "Technical committee leadership, mechanical design, and student training.",
    materials: [{ caption: "EXODIA line-follower workshop CAD", href: "/work/exodia-line-follower.webp", image: "/work/exodia-line-follower.webp" }],
    steps: [
      { role: "Technical Head", date: "2026 · Current", achievements: ["I oversee all technical committees across Eccatronics, following my work leading the mechanical design committee."] },
      { role: "Mechanical Design Head", date: "From Apr 2026", achievements: ["Lead mechanical design from concept sketches through 3D models and manufacturing drawings.", "Designed and led a three-day CSWA preparation bootcamp with 12+ contact hours alongside Creativa Ismailia."] },
      { role: "Vice Head, Mechanical Committee", date: "Oct 2024 – Mar 2026", achievements: ["Coordinated design sub-teams and mentored junior members on SOLIDWORKS and fabrication.", "Spoke at EXODIA 2025 and co-led a line-follower robotics workshop."] },
      { role: "Mechanical Team Member", date: "2023–2024 season", achievements: ["Recognized for contributions during the Eccatronics season."], proof: { id: "eccatronics-2024", label: "Team recognition" } },
    ],
  },
  {
    team: "SCU Racing Team",
    description: "Aerodynamics, technical training, and Formula Student.",
    steps: [
      { role: "Aerodynamics Bootcamp Speaker", date: "Jan 2026", achievements: ["Taught airfoil mechanics and led a hands-on SOLIDWORKS workshop on modeling Formula Student bodywork."] },
      { role: "Aerodynamics Head", date: "Mar 2026 – Present", achievements: ["Led aero component geometry, airfoil selection, and the rear-wing structural layout.", "Represented the team at Formula Student UK 2026 in Silverstone and led the group that completed the cost report."], resource: { href: "/projects/formula-student-aerodynamics", label: "Aero design, simulation and cost report" } },
    ],
  },
  {
    team: "Kadry Group",
    description: "Agricultural equipment, internal software, and company events.",
    materials: [
      { caption: "Ebtekar Agri-Green", href: "/work/kadry-ebtekar.webp", image: "/work/kadry-ebtekar.webp" },
      { caption: "Agri4Egypt", href: "/work/kadry-agri4egypt.webp", image: "/work/kadry-agri4egypt.webp" },

    ],
    steps: [
      { role: "Ebtekar Agri-Green Business Bootcamp", date: "Nov 2025", achievements: ["Participated in the business bootcamp as part of Kadry Group."], proof: { id: "ebtekar", label: "Bootcamp certificate" } },
      { role: "Mechanical Engineering Intern", date: "Dec 2025 – Present", achievements: ["Led the SOLIDWORKS prototype design for the hybrid mixer and ball mill. The team studied IoT monitoring and prepared a fabrication quotation.", "Co-developed the motor monitoring prototype, focusing on enclosure design and sensor mounting."], resource: { href: "/projects/kadry-os", label: "Kadry OS · Planning and implementation" } },
    ],
  },
  {
    team: "Student community & development",
    description: "Student volunteering and formal leadership training.",
    steps: [
      { role: "IEEE SCU Student Branch · HR Team", date: "2023–2024", achievements: ["Recognized for contributions to the HR team during the student branch season."], proof: { id: "ieee-hr", label: "IEEE recognition" } },
      { role: "Aspire Leaders Program", date: "Sep 2026", achievements: ["Completed all modules and 40 hours of leadership coursework."], proof: { id: "aspire", label: "Aspire certificate" } },
    ],
  },
];

const section = "border-b border-[#e6e6e3]/60 px-4 py-16 sm:px-8 md:px-12 md:py-20";
const heading = "text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl";

export function CompetencySection() {
  return (
    <section id="competencies" aria-labelledby="competencies-title" className={section}>
      <div className="mx-auto max-w-7xl">
        <h2 id="competencies-title" className={heading}>Core Competencies</h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {skills.map(skill => (
            <article key={skill.title} className="overflow-hidden rounded-2xl border border-[#e2e2df] bg-white">
              {skill.image && (
                <div className="relative aspect-[2/1] bg-[#e7ebee]">
                  <Image src={skill.image} alt={skill.imageAlt} fill sizes="(max-width: 1023px) 90vw, 320px" className="object-contain" />
                </div>
              )}
              <div className="p-5">
                <skill.icon aria-hidden="true" className="mb-3 size-5 text-[#0052C9]" />
                <h3 className="text-lg font-bold tracking-tight">{skill.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#555]">{skill.description}</p>
                <Link href={skill.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052C9] hover:underline">
                  {skill.label} <ArrowUpRight aria-hidden="true" size={15} />
                </Link>
                {skill.credential && (
                  <p className="mt-2">
                    <a className="credential-action" href={`/certificates/${skill.credential.id}.webp`}><BadgeCheck size={16} />{skill.credential.label}</a>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LeadershipSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-[#111111] px-4 py-16 text-white sm:px-8 md:px-12 md:py-20">
      <div className="mx-auto max-w-7xl">
        <h2 id="experience-title" className={heading}>Leadership &amp; Engineering Journeys</h2>
        <div className="mt-8 divide-y divide-[#424242] border-y border-[#424242]">
          {journeys.map(journey => (
            <article key={journey.team} className="py-7 md:grid md:grid-cols-[minmax(190px,0.65fr)_1.35fr] md:gap-x-12">
              <div><h3 className="text-2xl font-bold tracking-tight">{journey.team}</h3>
              <p className="mt-1 text-sm text-[#b5b5b5]">{journey.description}</p></div>
              <ol className="mt-5 md:mt-0 space-y-5 border-l border-[#4d4d4d] pl-4">
                {journey.steps.map(step => (
                  <li key={step.role} className="relative before:absolute before:-left-[21px] before:top-1.5 before:size-2.5 before:rounded-full before:bg-[#6da4ff]">
                    <p className="font-mono text-xs text-[#a6c8ff]">{step.date}</p>
                    <h4 className="mt-1 text-sm font-bold">{step.role}</h4>
                    {step.achievements.length > 0 && (
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-sm leading-relaxed text-[#ccc]">
                        {step.achievements.map(achievement => <li key={achievement}>{achievement}</li>)}
                      </ul>
                    )}
                    {step.resource && <a className="mt-2 inline-flex text-xs font-semibold text-[#a6c8ff] underline" href={step.resource.href}>{step.resource.label}</a>}
                    {step.proof && (
                      <a className="credential-action" href={`/certificates/${step.proof.id}.webp`}><BadgeCheck size={16} />{step.proof.label}</a>
                    )}
                  </li>
                ))}
              </ol>
              {journey.materials && (
                <ul className="mt-5 grid max-w-3xl gap-4 sm:grid-cols-[repeat(auto-fit,minmax(220px,1fr))] md:col-start-2">
                  {journey.materials.map(material => (
                    <li key={material.href}>
                      <a href={material.href} className="group block overflow-hidden rounded-xl bg-[#23252a] text-sm font-semibold text-white">
                        {material.image && <Image src={material.image} alt="" width={180} height={110} className="h-52 w-full bg-[#e7e8e6] object-cover" />}
                        <span className="flex items-center justify-between gap-2 p-3">{material.caption}<ArrowUpRight size={15} /></span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
