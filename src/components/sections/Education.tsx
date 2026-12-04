import { SectionHeading } from "@/components/ui/SectionHeading";
import { education } from "@/content/skills";

export function Education() {
  const first = education.at(-1)?.years.split("–")[0]?.trim();
  const last = education[0]?.years.split("–")[1]?.trim();
  return (
    <section id="education" aria-labelledby="edu-h" className="flex flex-col gap-8 pt-[clamp(72px,9cqi,128px)]">
      <SectionHeading id="edu-h" label={first && last ? `${first} – ${last}` : "Education"} title="Education" />
      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,480px),1fr))] gap-4 p-0">
        {education.map((entry) => (
          <li
            key={entry.degree}
            className="reveal reveal-left flex flex-col gap-1 rounded-md border border-line bg-surface px-6 py-5 shadow-sm"
          >
            <span className="text-[13px] text-muted">{entry.years}</span>
            <h3 className="m-0 font-display text-xl leading-[1.3] font-semibold tracking-[-0.02em]">{entry.degree}</h3>
            <p className="m-0 text-muted">{entry.school}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
