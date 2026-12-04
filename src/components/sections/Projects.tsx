import Image from "next/image";
import { ArrowUpRight, ExternalLink, VisitArrow } from "@/components/ui/icons";
import { NewTabLink } from "@/components/ui/NewTabLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { copy } from "@/content/copy";
import { featuredProjects, moreProjects } from "@/content/projects";
import type { FeaturedProject } from "@/content/types";
import { cn } from "@/lib/cn";
import { countLabel } from "@/lib/count";

const hostOf = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
const pad = (n: number) => String(n).padStart(2, "0");

function Stack({ items }: { items: readonly string[] }) {
  return (
    <ul aria-label={copy.projects.stackLabel} className="proj-stack m-0 flex list-none flex-wrap gap-y-0.5 p-0 font-mono text-xs text-muted">
      {items.map((item) => (
        <li key={item} className="whitespace-nowrap">
          {item}
        </li>
      ))}
    </ul>
  );
}

function Visit({ project }: { project: FeaturedProject }) {
  const host = hostOf(project.url);
  return (
    <NewTabLink
      href={project.url}
      label={`${project.name}, ${copy.projects.visit} ${host}`}
      className="proj-visit inline-flex min-h-7 w-fit items-center gap-1.5 border-b border-accent pb-0.5 font-mono text-[13px] font-medium text-fg pointer-coarse:min-h-11"
    >
      {host} <VisitArrow />
    </NewTabLink>
  );
}

/**
 * Every featured project has the screenshot on the left: it wipes open from the left edge
 * while the text slides in from the right, so the two meet in the middle.
 */
const FRAME_REVEAL = "reveal reveal-wipe";
const TEXT_REVEAL = "reveal reveal-right";

function Frame({ project, lead, className }: { project: FeaturedProject; lead?: boolean; className?: string }) {
  return (
    <div className={cn("proj-frame aspect-video overflow-hidden rounded-md border border-line bg-surface-2", className)}>
      <Image
        src={project.image}
        alt=""
        sizes={lead ? "(max-width: 760px) 100vw, (max-width: 1000px) 50vw, 700px" : "(max-width: 760px) 100vw, 400px"}
        placeholder="blur"
        className="block size-full object-cover object-top"
      />
    </div>
  );
}

function ProjectText({ project, index, short }: { project: FeaturedProject; index: number; short?: boolean }) {
  return (
    <>
      <h3
        className={cn(
          "proj-name m-0 font-display leading-[1.12] font-semibold tracking-[-0.01em]",
          short ? "text-[clamp(22px,2.4cqi,26px)]" : "text-[clamp(26px,2.7cqi,32px)]",
        )}
      >
        {project.name}
      </h3>
      {/* Shown above the name; kept after it in the DOM so the name is read first. */}
      <p className="order-first m-0 flex flex-nowrap items-baseline gap-2.5 text-[11px] font-semibold tracking-[0.1em] text-muted uppercase">
        <span className="font-mono font-medium tracking-normal text-accent">{pad(index + 1)}</span>
        <span className="min-w-0">{project.category}</span>
      </p>
      <p className="m-0 max-w-[58ch] text-[15px] text-muted">{short ? project.summary : project.description}</p>
    </>
  );
}

export function Projects() {
  const [lead, ...rest] = featuredProjects;
  const total = featuredProjects.length + moreProjects.length;

  return (
    <section id="projects" aria-labelledby="proj-h" className="flex flex-col gap-8 pt-section">
      <SectionHeading id="proj-h" label={countLabel(total, copy.projects.builds)} title={copy.projects.title} />

      <div>
        {lead ? (
          <article className="proj grid grid-cols-[7fr_5fr] items-start gap-10 pb-10 @max-[1000px]:grid-cols-2 @max-[1000px]:gap-8 @max-[760px]:grid-cols-1 @max-[760px]:gap-5">
            <Frame project={lead} lead className={FRAME_REVEAL} />
            <div className={cn("flex min-w-0 flex-col gap-3 pt-1.5", TEXT_REVEAL)}>
              <ProjectText project={lead} index={0} />
              <Stack items={lead.stack} />
              <Visit project={lead} />
            </div>
          </article>
        ) : null}

        <div className="border-t border-line">
          {rest.map((project, i) => (
            <article
              key={project.url}
              className="proj grid grid-cols-[4fr_8fr] items-center gap-10 border-b border-line py-7 last:border-b-0 last:pb-0 @max-[760px]:grid-cols-1 @max-[760px]:gap-5"
            >
              <Frame project={project} className={FRAME_REVEAL} />
              <div className={cn("flex min-w-0 flex-col gap-2.5", TEXT_REVEAL)}>
                <ProjectText project={project} index={i + 1} short />
                <div className="flex flex-col items-start gap-3">
                  <Stack items={project.stack} />
                  <Visit project={project} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        <h3 className="reveal reveal-left eyebrow m-0 text-muted">
          {copy.projects.moreTitle}
        </h3>
        <ul className="m-0 list-none border-t border-line-strong p-0">
          {moreProjects.map((project, i) => (
            <li key={project.url} className="reveal reveal-row">
              <NewTabLink
                href={project.url}
                label={`${project.name}, ${project.kind}`}
                className="row flex items-center gap-x-[clamp(16px,2.4cqi,28px)] gap-y-4 border-b border-line px-[clamp(8px,1.2cqi,16px)] py-4 @max-[560px]:items-start @max-[560px]:gap-x-3.5 @max-[560px]:px-0"
              >
                <span className="w-6 flex-none font-mono text-xs font-medium text-accent @max-[560px]:hidden">
                  {pad(featuredProjects.length + i + 1)}
                </span>
                <span className="thumb aspect-[16/10] w-[clamp(88px,11cqi,128px)] flex-none overflow-hidden rounded-sm border border-line bg-surface-2 @max-[560px]:mt-1 @max-[560px]:aspect-square">
                  <Image
                    src={project.image}
                    alt=""
                    // Square crop on mobile shows the 16:10 shot about 141px wide.
                    sizes="(max-width: 560px) 144px, 128px"
                    className="block size-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-auto flex-col gap-0.5">
                  <span className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                    <span className="inline-flex items-center gap-1.5 font-display text-[clamp(18px,1.8cqi,22px)] font-semibold tracking-[-0.02em]">
                      {project.name}
                      {/* On narrow screens a small arrow replaces the boxed link button to free up width. */}
                      <ArrowUpRight size={16} aria-hidden="true" className="arw-inline hidden flex-none text-accent @max-[560px]:block" />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.12em] text-muted uppercase">{project.kind}</span>
                  </span>
                  <span className="text-[15px] text-muted">{project.description}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="arw grid size-11 flex-none place-items-center rounded-md border border-line-strong text-accent @max-[560px]:hidden"
                >
                  <ExternalLink />
                </span>
              </NewTabLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
