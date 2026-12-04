import { SectionHeading } from "@/components/ui/SectionHeading";
import { anchors, copy } from "@/content/copy";
import { skills } from "@/content/skills";
import { countLabel } from "@/lib/count";

export function Skills() {
  return (
    <section id={anchors.skills} aria-labelledby="skills-h" className="flex flex-col gap-8 pt-section">
      <SectionHeading id="skills-h" label={countLabel(skills.length, copy.skills.areas)} title={copy.skills.title} />
      {/* one panel, one row per area: the area on the left, its skills as a line of text */}
      <dl className="m-0 overflow-hidden rounded-lg border border-line bg-surface shadow-sm">
        {skills.map((group) => (
          <div
            key={group.group}
            className="reveal reveal-blur grid grid-cols-[minmax(0,220px)_1fr] items-baseline gap-x-8 gap-y-1.5 border-t border-line px-[clamp(20px,3cqi,32px)] py-4 first:border-t-0 @max-[640px]:grid-cols-1"
          >
            <dt className="eyebrow text-muted">{group.group}</dt>
            <dd className="m-0">
              <ul className="dot-list m-0 flex list-none flex-wrap p-0 font-medium">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
