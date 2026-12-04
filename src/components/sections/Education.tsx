import { SectionHeading } from "@/components/ui/SectionHeading";
import { copy } from "@/content/copy";
import { education, yearsOf } from "@/content/education";

export function Education() {
  const first = Math.min(...education.map((entry) => entry.startYear));
  const last = Math.max(...education.map((entry) => entry.endYear));
  return (
    <section id="education" aria-labelledby="edu-h" className="flex flex-col gap-8 pt-section">
      <SectionHeading id="edu-h" label={`${first} – ${last}`} title={copy.education.title} />
      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,480px),1fr))] gap-4 p-0">
        {education.map((entry) => (
          <li
            key={entry.degree}
            className="reveal reveal-left flex flex-col gap-1 rounded-md border border-line bg-surface px-6 py-5 shadow-sm"
          >
            <span className="text-[13px] text-muted">{yearsOf(entry)}</span>
            <h3 className="m-0 font-display text-xl leading-[1.3] font-semibold tracking-[-0.02em]">{entry.degree}</h3>
            <p className="m-0 text-muted">{entry.school}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
