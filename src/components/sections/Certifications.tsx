import Image from "next/image";
import { ArrowUpRight } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications } from "@/content/certifications";

export function Certifications() {
  const count = certifications.length;
  return (
    <section id="certifications" aria-labelledby="cert-h" className="flex flex-col gap-8 pt-[clamp(72px,9cqi,128px)]">
      <SectionHeading id="cert-h" label={`${count} credential${count === 1 ? "" : "s"}`} title="Certifications" />
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,480px),1fr))] gap-6 p-0">
        {certifications.map((cert) => (
          <li
            key={cert.name}
            className="lift reveal flex flex-col gap-5 rounded-lg border border-line bg-surface p-[clamp(20px,3cqi,32px)] shadow-md"
          >
            <div className="flex items-center gap-5">
              <span className="flex-none rounded-md border border-line p-3 [background:radial-gradient(closest-side,var(--glow),transparent),var(--surface-2)]">
                <Image
                  src={cert.badge}
                  alt={`${cert.name} badge`}
                  width={104}
                  height={104}
                  sizes="104px"
                  quality={95}
                  className="block size-[clamp(64px,16cqi,104px)] object-contain"
                />
              </span>
              <div className="flex min-w-0 flex-[1_1_160px] flex-col gap-1.5">
                <span className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">
                  {cert.issuer} · {cert.issued}
                </span>
                <h3 className="m-0 font-display text-[clamp(22px,2.2cqi,26px)] leading-[1.15] font-semibold tracking-[-0.02em]">
                  {cert.name}
                </h3>
              </div>
            </div>
            <p className="m-0 text-muted">{cert.description}</p>
            <ul aria-label="Skills validated" className="m-0 flex list-none flex-wrap gap-2 p-0">
              {cert.skills.map((skill) => (
                <li key={skill} className="rounded-sm bg-surface-2 px-2.5 py-1 text-sm font-medium">
                  {skill}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <dl className="m-0 flex gap-6 text-sm">
                <div>
                  <dt className="text-muted">Issued</dt>
                  <dd className="m-0 font-semibold">{cert.issued}</dd>
                </div>
                <div>
                  <dt className="text-muted">Valid until</dt>
                  <dd className="m-0 font-semibold">{cert.expires}</dd>
                </div>
              </dl>
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${cert.name} on Credly (opens in new tab)`}
                className="btn inline-flex min-h-11 items-center gap-2 rounded-md border border-line-strong bg-surface px-4 text-sm font-semibold shadow-sm hover:border-accent hover:bg-accent-soft hover:text-accent"
              >
                <span>Verify on Credly</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
