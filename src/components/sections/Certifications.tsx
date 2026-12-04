import Image from "next/image";
import { ArrowUpRight } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications } from "@/content/certifications";

export function Certifications() {
  const count = certifications.length;
  return (
    <section id="certifications" aria-labelledby="cert-h" className="flex flex-col gap-8 pt-[clamp(72px,9cqi,128px)]">
      <SectionHeading id="cert-h" label={`${count} credential${count === 1 ? "" : "s"}`} title="Certifications" />
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,440px),1fr))] gap-5 p-0">
        {certifications.map((cert) => (
          <li
            key={cert.name}
            className="lift reveal reveal-scale flex flex-col gap-4 rounded-lg border border-line bg-surface p-[clamp(20px,2.6cqi,28px)] shadow-md"
          >
            <div className="flex items-center gap-[clamp(14px,2cqi,20px)]">
              <span className="cert-badge flex-none rounded-md border border-line p-2 [background:radial-gradient(closest-side,var(--glow),transparent),var(--surface-2)]">
                <Image
                  src={cert.badge}
                  alt={`${cert.name} badge`}
                  width={72}
                  height={72}
                  sizes="72px"
                  quality={95}
                  className="block size-[clamp(56px,7cqi,72px)] object-contain"
                />
              </span>
              <div className="flex min-w-0 flex-col gap-1">
                <span className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">
                  {cert.issuer} · {cert.issued}
                </span>
                <h3 className="m-0 font-display text-[clamp(20px,2cqi,24px)] leading-[1.2] font-semibold tracking-[-0.02em]">
                  {cert.name}
                </h3>
              </div>
            </div>
            <p className="m-0 text-[15px] text-muted">{cert.description}</p>
            <ul aria-label="Skills validated" className="m-0 flex list-none flex-wrap gap-1.5 p-0">
              {cert.skills.map((skill) => (
                <li key={skill} className="rounded-sm bg-surface-2 px-2 py-0.5 text-[13px] font-medium">
                  {skill}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4">
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${cert.name} on Credly (opens in new tab)`}
                className="u-link inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent"
              >
                <span>Verify on Credly</span>
                <ArrowUpRight size={16} />
              </a>
              <span className="text-[13px] text-muted">Valid until {cert.expires}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
