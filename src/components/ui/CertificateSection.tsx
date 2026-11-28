import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { certificates } from "@/data/certificates";

export function CertificateSection() {
  return (
    <section id="certificates" aria-labelledby="certificates-title" className="border-b border-[#e6e6e3]/60 px-4 py-14 sm:px-8 md:px-12 md:py-16">
      <div className="mx-auto max-w-7xl">
        <h2 id="certificates-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">Certificates &amp; Recognition</h2>
        <ul className="mt-6 grid auto-rows-fr grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {certificates.map(certificate => {
            const image = `/certificates/${certificate.id}.webp`;
            return (
              <li id={`certificate-${certificate.id}`} key={certificate.id} className="scroll-mt-24 rounded-xl target:ring-2 target:ring-[#0052C9] target:ring-offset-4">
                <a
                  href={image}
                  target="_blank"
                  rel="noreferrer"
                  className="group block h-full overflow-hidden rounded-xl border border-[#dcdedc] bg-white p-1.5 shadow-xs transition-[border-color,box-shadow,translate] duration-200 hover:border-[#5784ba] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0052C9] motion-safe:hover:-translate-y-0.5 sm:p-2"
                >
                  <div className="relative aspect-[2.25] overflow-hidden rounded-lg bg-[#edf0f2]">
                    <div className="absolute inset-2 transition-transform duration-200 motion-safe:group-hover:scale-[1.035]">
                      <Image src={image} alt="" fill sizes="(max-width: 639px) 44vw, (max-width: 1023px) 29vw, 290px" className="object-contain" />
                    </div>
                    <span aria-hidden="true" className="absolute right-1.5 top-1.5 grid size-7 place-items-center rounded-full border border-white/70 bg-[#172233e8] text-white shadow-sm transition-colors group-hover:bg-[#0052C9]">
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                  <div className="px-1.5 pb-2 pt-2 sm:px-2.5">
                    <p className="text-[10px] font-semibold leading-tight text-[#0052A0]">{certificate.category}</p>
                    <h3 className="mt-1 line-clamp-2 text-xs font-bold leading-snug text-[#111] sm:text-sm">{certificate.title}</h3>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#4f555a]">{certificate.issuer}</p>
                    {certificate.date && <p className="mt-1.5 font-mono text-[10px] text-[#555]">{certificate.date}</p>}
                  </div>
                  <span className="sr-only">Open certificate image in a new tab</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
