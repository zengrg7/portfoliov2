import { SectionHeading } from "@/components/ui/SectionHeading";
import { copy } from "@/content/copy";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { cssVars } from "@/lib/css-vars";
import { careerStartYear } from "@/lib/dates";

/**
 * The lead fills in word by word as it scrolls through the viewport (scroll-driven, see .scrub in
 * globals.css). Words stay real text, so it reads normally; browsers without scroll timelines show it as is.
 */
function ScrubText({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <p className="scrub m-0 max-w-[64ch]" style={cssVars({ "--n": words.length })}>
      {words.map((word, i) => (
        <span key={i} className="scrub-word" style={cssVars({ "--i": i })}>
          {word}
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </p>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-h" className="flex flex-wrap gap-x-16 gap-y-6 pt-section">
      <SectionHeading id="about-h" label={`${copy.about.since} ${careerStartYear(experience)}`} title={copy.about.title} className="flex-[0_1_380px]" />
      <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-5 text-lg leading-[1.65]">
        <ScrubText text={profile.about.lead} />
        <p className="reveal reveal-blur m-0 max-w-[64ch] text-muted">{profile.about.body}</p>
      </div>
    </section>
  );
}
