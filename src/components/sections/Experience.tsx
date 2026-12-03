import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/content/experience";
import { cn } from "@/lib/cn";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-h" className="flex flex-col gap-8 pt-[clamp(72px,9cqi,128px)]">
      <SectionHeading id="exp-h" label="2022 – Present" title="Experience" />
      <ol className="m-0 flex list-none flex-col gap-4 p-0">
        {experience.map((job) => (
          <li
            key={job.company}
            className="reveal flex flex-wrap gap-x-12 gap-y-4 rounded-lg border border-line bg-surface p-[clamp(20px,3cqi,32px)] shadow-sm"
          >
            <div className="flex flex-[0_1_300px] flex-col gap-1">
              <h3 className="m-0 font-display text-[clamp(22px,2.2cqi,28px)] leading-[1.15] font-semibold tracking-[-0.02em]">
                {job.company}
              </h3>
              <span className="text-sm text-muted">{job.meta}</span>
            </div>
            <ol className="m-0 flex min-w-0 flex-[1_1_520px] list-none flex-col gap-7 border-l-2 border-line py-0 pr-0 pl-6">
              {job.roles.map((role) => (
                <li key={`${role.title}-${role.dates}`} className="relative flex flex-col gap-3">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-2 -left-[31px] box-border size-3 rounded-full border-2 border-accent-fill",
                      role.current ? "bg-accent-fill" : "bg-surface",
                    )}
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <h4 className="m-0 text-lg font-semibold">{role.title}</h4>
                      {role.current ? (
                        <span className="rounded-sm bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent">Current</span>
                      ) : null}
                    </div>
                    <span className="text-[13px] text-muted">{role.dates}</span>
                  </div>
                  <ul className="m-0 flex max-w-[70ch] list-none flex-col gap-2 p-0">
                    {role.highlights.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span aria-hidden="true" className="mt-2.5 size-[5px] flex-none rounded-[1px] bg-muted" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </section>
  );
}
