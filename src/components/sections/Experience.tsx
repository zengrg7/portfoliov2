import { ArrowUpRight } from "@/components/ui/icons";
import { NewTabLink } from "@/components/ui/NewTabLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { copy } from "@/content/copy";
import { experience } from "@/content/experience";
import { cn } from "@/lib/cn";
import { careerYears, formatRange, isCurrent, jobMeta } from "@/lib/dates";
import { displayHost } from "@/lib/url";

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="m-0 flex max-w-[70ch] list-none flex-col gap-2 p-0">
      {items.map((point) => (
        <li key={point} className="reveal reveal-blur flex gap-3">
          <span aria-hidden="true" className="mt-2.5 size-[5px] flex-none rounded-[1px] bg-muted" />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-h" className="flex flex-col gap-8 pt-section">
      <SectionHeading id="exp-h" label={careerYears(experience)} title={copy.experience.title} />
      <ol className="m-0 flex list-none flex-col gap-4 p-0">
        {experience.map((job) => (
          <li
            key={job.company}
            className="flex flex-wrap gap-x-12 gap-y-4 rounded-lg border border-line bg-surface p-[clamp(20px,3cqi,32px)] shadow-sm"
          >
            <div className="reveal reveal-left flex flex-[0_1_300px] flex-col gap-1">
              <h3 className="m-0 font-display text-[clamp(22px,2.2cqi,28px)] leading-[1.15] font-semibold tracking-[-0.02em]">
                {job.company}
              </h3>
              <span className="text-sm text-muted">{jobMeta(job)}</span>
            </div>
            {/* story-rail: an accent line with a glowing tip draws down this border as you read, once (ScrollReveal) */}
            <ol className="story-rail relative m-0 flex min-w-0 flex-[1_1_520px] list-none flex-col gap-7 border-l-2 border-line py-0 pr-0 pl-6">
              {job.roles.map((role) => (
                <li key={`${role.title}-${role.start}`} className="relative">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "story-dot absolute top-2 -left-[31px] z-10 box-border size-3 rounded-full border-2 border-accent-fill",
                      isCurrent(role) ? "bg-accent-fill" : "bg-surface",
                    )}
                  />
                  {/* the role moves in; the dot stays pinned to the line */}
                  <div className="reveal reveal-right flex flex-col gap-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <h4 className="m-0 text-lg font-semibold">{role.title}</h4>
                        {isCurrent(role) ? (
                          <span className="rounded-sm bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent">
                            {copy.experience.current}
                          </span>
                        ) : null}
                      </div>
                      <span className="text-[13px] text-muted">{formatRange(role.start, role.end)}</span>
                    </div>
                    {role.highlights ? <Highlights items={role.highlights} /> : null}
                    {role.groups?.map((group) => (
                      <div key={group.label} className="flex flex-col gap-2 pt-1">
                        <h5 className="reveal reveal-blur eyebrow m-0 text-accent">
                          {group.url ? (
                            <NewTabLink
                              href={group.url}
                              label={`${group.label}, ${copy.projects.visit} ${displayHost(group.url)}`}
                              className="inline-flex items-center gap-1 underline-offset-4 hover:underline pointer-coarse:min-h-11"
                            >
                              {group.label}
                              <ArrowUpRight size={13} aria-hidden="true" className="flex-none" />
                            </NewTabLink>
                          ) : (
                            group.label
                          )}
                        </h5>
                        <Highlights items={group.items} />
                      </div>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </section>
  );
}
