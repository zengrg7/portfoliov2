import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills } from "@/content/skills";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-h" className="flex flex-col gap-8 pt-[clamp(72px,9cqi,128px)]">
      <SectionHeading id="skills-h" label={`${skills.length} areas`} title="Skills" />
      <dl className="m-0 grid grid-cols-[repeat(auto-fill,minmax(min(100%,360px),1fr))] gap-4">
        {skills.map((group) => (
          <div
            key={group.group}
            className="reveal flex flex-col gap-3 rounded-md border border-line bg-surface px-6 py-5 shadow-sm"
          >
            <dt className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">{group.group}</dt>
            <dd className="m-0">
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {group.items.map((item) => (
                  <li key={item} className="rounded-sm bg-surface-2 px-2.5 py-1 text-sm font-medium">
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
