import type { ReactNode } from "react";
import { ArrowUpRight, Download, Mail } from "@/components/ui/icons";
import { MaskedWords } from "@/components/ui/MaskedWords";
import { NewTabLink } from "@/components/ui/NewTabLink";
import { certifications } from "@/content/certifications";
import { anchors, copy } from "@/content/copy";
import { site } from "@/content/site";
import { cssVars } from "@/lib/css-vars";
import { badgeLinkLabel, profileLinkLabel } from "@/lib/labels";
import { SEP } from "@/lib/separator";

function Row({ term, index, children }: { term: string; index: number; children: ReactNode }) {
  return (
    <div
      style={cssVars({ "--ri": index })}
      className="contact-row flex min-h-[52px] items-center justify-between gap-4 border-b border-panel-line py-3"
    >
      <dt className="flex-none whitespace-nowrap opacity-75">{term}</dt>
      <dd className="m-0 text-right font-semibold">{children}</dd>
    </div>
  );
}

function ProfileLink({ href, text, label }: { href: string; text: string; label: string }) {
  return (
    <NewTabLink href={href} label={label} className="u-link inline-flex min-h-11 items-center gap-1.5">
      <span>{text}</span>
      <ArrowUpRight size={16} />
    </NewTabLink>
  );
}

/** The contact list, in display order. */
function rows(): { key: string; term: string; content: ReactNode }[] {
  return [
    {
      key: "email",
      term: copy.contact.email,
      content: (
        <a href={`mailto:${site.email}`} className="u-link">
          <span>{site.email}</span>
        </a>
      ),
    },
    {
      key: "location",
      term: copy.contact.location,
      content: (
        <>
          {/* On narrow screens the time zone drops to its own line, still right-aligned. */}
          <span className="whitespace-nowrap">{site.location.label}</span>{" "}
          <span className="whitespace-nowrap">
            {SEP.trimStart()}
            {site.location.timezone}
          </span>
        </>
      ),
    },
    ...site.profiles.map((profile) => ({
      key: profile.href,
      term: profile.label,
      content: (
        <ProfileLink href={profile.href} text={profile.text} label={profileLinkLabel(profile)} />
      ),
    })),
    {
      key: "credly",
      term: copy.contact.credly,
      content: (
        // The badges live on two Credly accounts, so each gets its own link.
        <span className="flex flex-wrap justify-end gap-x-4">
          {certifications.map((cert) => (
            <ProfileLink key={cert.url} href={cert.url} text={cert.shortName} label={badgeLinkLabel(cert)} />
          ))}
        </span>
      ),
    },
  ];
}

export function Contact() {
  return (
    <section
      id={anchors.contact}
      aria-labelledby="contact-h"
      className="panel reveal reveal-scale mt-section flex flex-wrap items-start gap-x-[clamp(40px,6cqi,96px)] gap-y-10 rounded-lg border border-panel-border px-[clamp(24px,6cqi,72px)] py-[clamp(32px,6cqi,72px)] text-panel-fg shadow-lg [background:var(--panel-bg)]"
    >
      <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-6">
        <span className="eyebrow opacity-85">{copy.contact.eyebrow}</span>
        <h2
          id="contact-h"
          // its own trigger: the title sits well below the panel's top edge
          className="reveal reveal-words m-0 max-w-[16em] font-display text-[clamp(36px,5.5cqi,72px)] leading-none font-semibold tracking-[-0.02em]"
        >
          <MaskedWords text={copy.contact.title} />
        </h2>
        <p className="m-0 max-w-[34em] text-lg opacity-90">{copy.contact.body}</p>
        <div className="flex max-w-[640px] flex-wrap gap-3">
          <a
            href={`mailto:${site.email}`}
            className="btn inline-flex h-14 flex-[1_1_240px] items-center justify-center gap-3 rounded-md px-6 font-semibold text-panel-btn-fg shadow-md [background:var(--panel-btn-bg)] hover:shadow-lg hover:[background:var(--panel-btn-bg-hover)]"
          >
            <Mail />
            <span>{site.email}</span>
          </a>
          <a
            href={site.resume.href}
            download={site.resume.fileName}
            className="btn inline-flex h-14 flex-[1_1_240px] items-center justify-center gap-3 rounded-md border-[1.5px] border-panel-line px-6 font-semibold hover:border-panel-fg hover:bg-panel-ghost-hover"
          >
            <Download />
            <span>{copy.contact.resume}</span>
          </a>
        </div>
      </div>

      <dl className="m-0 flex min-w-0 flex-[1_1_300px] flex-col text-base">
        {/* rows stagger in by their position in this list */}
        {rows().map((row, i) => (
          <Row key={row.key} term={row.term} index={i}>
            {row.content}
          </Row>
        ))}
      </dl>
    </section>
  );
}
