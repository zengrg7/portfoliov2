import Image from "next/image";
import { ArrowRight } from "@/components/ui/icons";
import { certifications } from "@/content/certifications";
import { profile } from "@/content/profile";
import { site } from "@/content/site";
import { cssVars as vars } from "@/lib/css-vars";

/**
 * The name types out one character at a time with a caret (timing in globals.css).
 * Screen readers and search engines get the plain name; the animated copy is hidden from them.
 */
function TypedName({ name }: { name: string }) {
  const chars = [...name];
  return (
    <>
      <span className="sr-only">{name}</span>
      <span aria-hidden="true">
        {name.split(" ").map((word, w, words) => {
          const start = words.slice(0, w).join(" ").length + (w > 0 ? 1 : 0);
          return (
            <span key={`${word}-${w}`}>
              {w > 0 ? (
                <span className="typed-char" style={vars({ "--c": start - 1 })}>
                  {" "}
                </span>
              ) : null}
              <span className="whitespace-nowrap">
                {[...word].map((ch, c) => {
                  const index = start + c;
                  return (
                    <span
                      key={index}
                      className={index === chars.length - 1 ? "typed-char typed-last" : "typed-char"}
                      style={vars({ "--c": index })}
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>
            </span>
          );
        })}
      </span>
    </>
  );
}

const PHRASE_PAUSE_ID = "phrase-pause";

/**
 * The underlined phrase cycles through three phrases, each rolling in letter by letter.
 * All three share one grid cell, so the line never reflows. Pure CSS.
 * It pauses on hover, and the phrase is a label for PhrasePause: tapping it, or toggling
 * the checkbox from the keyboard, pauses and resumes it, and stops the availability dot's
 * pulse along with it (WCAG 2.2.2).
 */
function RotatingPhrase({ phrases, hint }: { phrases: readonly string[]; hint: string }) {
  return (
    <>
      <span className="sr-only">{phrases[0]}</span>
      <label htmlFor={PHRASE_PAUSE_ID} aria-hidden="true" title={hint} className="rotator text-accent">
        {phrases.map((phrase, w) => (
          <span key={phrase} className="rotator-word" style={vars({ "--w": w })}>
            {[...phrase].map((ch, c) => (
              <span key={c} className="rotator-char" style={vars({ "--c": c })}>
                {/* each letter is inline-block so it can move; a plain space would collapse */}
                {ch === " " ? "\u00a0" : ch}
              </span>
            ))}
          </span>
        ))}
      </label>
    </>
  );
}

/**
 * Visually hidden pause switch for RotatingPhrase; its focus ring shows on the phrase.
 * The name includes every phrase, so voice control can target whichever one is showing.
 */
function PhrasePause({ phrases, label }: { phrases: readonly string[]; label: string }) {
  return (
    <input
      id={PHRASE_PAUSE_ID}
      type="checkbox"
      aria-label={`${label}: ${phrases.join(", ")}`}
      className="phrase-pause sr-only"
    />
  );
}

/** Stat value such as "4+": the number counts up from 0, any suffix stays put. */
function StatValue({ value }: { value: string }) {
  const match = /^(\d+)(.*)$/.exec(value);
  if (!match) return value;
  const [, num, suffix] = match;
  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        <span className="count" style={vars({ "--to": Number(num) })} />
        {suffix}
      </span>
    </>
  );
}

export function Hero() {
  const { tagline } = profile;
  return (
    <section id="top" className="hero" aria-labelledby="hero-name">
      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-[clamp(40px,5cqi,72px)] px-[clamp(16px,4cqi,48px)] pt-[clamp(48px,7cqi,112px)] pb-[clamp(32px,4cqi,56px)]">
        <div className="flex flex-wrap items-center gap-x-[clamp(40px,6cqi,96px)] gap-y-12">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-[clamp(20px,3cqi,32px)]">
            <div className="rise rise-1 flex flex-wrap items-center gap-x-4 gap-y-3">
              <p className="eyebrow-rule m-0 text-xs font-semibold tracking-[0.12em] text-accent uppercase">
                {profile.eyebrow}
              </p>
              {profile.availability ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-live-line bg-live-soft py-1 pr-3 pl-2.5 text-[13px] font-medium text-live-ink">
                  <span className="live-dot" aria-hidden="true" />
                  {profile.availability}
                </span>
              ) : null}
            </div>

            <h1
              id="hero-name"
              className="m-0 font-display text-[clamp(56px,8.4cqi,124px)] leading-[0.92] font-semibold tracking-[-0.02em]"
            >
              <TypedName name={site.name} />
            </h1>

            <p className="rise rise-3 m-0 max-w-[22em] font-display text-[clamp(24px,3.2cqi,42px)] leading-[1.2] font-medium tracking-[-0.015em] text-muted italic">
              {tagline.before}
              <RotatingPhrase phrases={tagline.highlights} hint={tagline.pauseHint} />
              {tagline.after}
            </p>
            <PhrasePause phrases={tagline.highlights} label={tagline.pauseLabel} />

            <div className="rise rise-4 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="btn nudge inline-flex h-[52px] items-center gap-2 rounded-md px-6 font-semibold text-accent-ink shadow-md [background:var(--accent-grad)] hover:shadow-lg hover:[background:var(--accent-grad-hover)]"
              >
                <span>Get in touch</span>
                <ArrowRight />
              </a>
              <a
                href="#projects"
                className="btn inline-flex h-[52px] items-center rounded-md border border-line-strong bg-surface px-6 font-semibold text-fg shadow-sm hover:border-accent hover:bg-accent-soft hover:text-accent"
              >
                View projects
              </a>
            </div>
          </div>

          <div className="portrait-in reveal reveal-scale relative mx-auto max-w-[360px] flex-[1_1_280px]">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-lg border border-line-strong bg-accent-soft"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-line bg-surface-2 shadow-lg">
              <Image
                src={profile.portrait.src}
                alt={profile.portrait.alt}
                fill
                priority
                quality={95}
                sizes="(max-width: 760px) 90vw, 360px"
                className="object-cover"
              />
              <div className="absolute right-3.5 bottom-3.5 flex gap-1.5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.28)]">
                {certifications.map((cert, i) => (
                  <Image
                    key={cert.name}
                    src={cert.badge}
                    alt={`${cert.name} badge`}
                    width={48}
                    height={48}
                    quality={95}
                    className="hero-badge block size-12 object-contain"
                    style={vars({ "--b": i })}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <ul
          aria-label="Highlights"
          className="rise rise-5 reveal m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,150px),1fr))] gap-px overflow-hidden rounded-lg border border-line bg-line p-0 shadow-sm"
        >
          {profile.stats.map((stat) => (
            <li
              key={stat.label}
              className="flex flex-col gap-1.5 bg-surface px-[clamp(20px,2.6cqi,32px)] py-[clamp(18px,2.4cqi,28px)]"
            >
              <span className="grad-num font-display text-[clamp(34px,3.6cqi,46px)] leading-none font-semibold tracking-[-0.02em] tabular-nums">
                <StatValue value={stat.value} />
              </span>
              <span className="text-sm text-muted">{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
