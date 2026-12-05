import Image from "next/image";
import { ArrowRight } from "@/components/ui/icons";
import { splitWords } from "@/components/ui/WordSpans";
import { certifications } from "@/content/certifications";
import { anchors, copy } from "@/content/copy";
import { profile } from "@/content/profile";
import { site } from "@/content/site";
import type { Stat } from "@/content/types";
import { cssVars } from "@/lib/css-vars";
import { badgeAlt, phrasePauseLabel } from "@/lib/labels";

/** The name's characters: TypedName types them out, and the hero's timing scales with their count. */
const NAME_CHARS = [...site.name];

/**
 * The name types out one character at a time with a caret (timing in globals.css).
 * The letters are the heading's own text, not an aria-hidden copy beside a visually hidden
 * one: crawlers such as Bingbot skip both kinds of hidden text and report the h1 as empty.
 * The spans are inline with no whitespace inside a word, so the heading still reads as the name.
 */
function TypedName() {
  const name = site.name;
  return (
    <>
      {splitWords(name).map((word, w, words) => {
        const start = words.slice(0, w).join(" ").length + (w > 0 ? 1 : 0);
        return (
          <span key={`${word}-${w}`}>
            {w > 0 ? (
              <span className="typed-char" style={cssVars({ "--c": start - 1 })}>
                {" "}
              </span>
            ) : null}
            <span className="whitespace-nowrap">
              {[...word].map((ch, c) => {
                const index = start + c;
                return (
                  <span
                    key={index}
                    className={index === NAME_CHARS.length - 1 ? "typed-char typed-last" : "typed-char"}
                    style={cssVars({ "--c": index })}
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
          </span>
        );
      })}
    </>
  );
}

const PHRASE_PAUSE_ID = "phrase-pause";

/**
 * The underlined phrase cycles through its phrases, each rolling in letter by letter.
 * They all share one grid cell, so the line never reflows. Pure CSS.
 * It pauses on hover, and the phrase is a label for PhrasePause: tapping it, or toggling
 * the checkbox from the keyboard, pauses and resumes it (WCAG 2.2.2).
 */
function RotatingPhrase({ phrases, hint }: { phrases: readonly string[]; hint: string }) {
  return (
    <>
      <span className="sr-only">{phrases[0]}</span>
      <label
        htmlFor={PHRASE_PAUSE_ID}
        aria-hidden="true"
        title={hint}
        className="rotator text-accent"
        // the cycle is one slot per phrase (see .rotator in globals.css)
        style={cssVars({ "--rot-n": phrases.length })}
      >
        {phrases.map((phrase, w) => (
          <span key={phrase} className="rotator-word" style={cssVars({ "--w": w })}>
            {[...phrase].map((ch, c) => (
              <span key={c} className="rotator-char" style={cssVars({ "--c": c })}>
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
function PhrasePause({ phrases }: { phrases: readonly string[] }) {
  return (
    <input
      id={PHRASE_PAUSE_ID}
      type="checkbox"
      role="switch"
      aria-label={phrasePauseLabel(phrases)}
      className="phrase-pause sr-only"
    />
  );
}

/** Stat value such as "4+": the number counts up from 0, any suffix stays put. */
function StatValue({ count, suffix = "" }: Pick<Stat, "count" | "suffix">) {
  return (
    <>
      <span className="sr-only">{`${count}${suffix}`}</span>
      <span aria-hidden="true">
        <span className="count" style={cssVars({ "--to": count })} />
        {suffix}
      </span>
    </>
  );
}

export function Hero() {
  const { tagline } = profile;
  return (
    <section
      id={anchors.top}
      className="hero"
      aria-labelledby="hero-name"
      // the hero's entrance is timed off the name's length (see .hero in globals.css)
      style={cssVars({ "--name-len": NAME_CHARS.length })}
    >
      <div className="page-gutter relative flex flex-col gap-[clamp(40px,5cqi,72px)] pt-[clamp(48px,7cqi,112px)] pb-[clamp(32px,4cqi,56px)]">
        <div className="flex flex-wrap items-center gap-x-[clamp(40px,6cqi,96px)] gap-y-12">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-[clamp(20px,3cqi,32px)]">
            <p className="rise rise-1 eyebrow eyebrow-rule m-0 text-accent">
              {profile.eyebrow}
            </p>

            <h1
              id="hero-name"
              className="m-0 display-heading text-[clamp(56px,8.4cqi,124px)] leading-[0.92]"
            >
              <TypedName />
            </h1>

            <p className="rise rise-3 m-0 max-w-[22em] font-display text-[clamp(24px,3.2cqi,42px)] leading-[1.2] font-medium tracking-[-0.015em] text-muted italic">
              {tagline.before}
              <RotatingPhrase phrases={tagline.highlights} hint={copy.hero.pauseHint} />
              {tagline.after}
            </p>
            <PhrasePause phrases={tagline.highlights} />

            <div className="rise rise-4 flex flex-wrap gap-3">
              <a
                href={copy.hero.primary.href}
                className="btn nudge inline-flex h-[52px] items-center gap-2 rounded-md px-6 font-semibold text-accent-ink shadow-md [background:var(--accent-grad)] hover:shadow-lg hover:[background:var(--accent-grad-hover)]"
              >
                <span>{copy.hero.primary.label}</span>
                <ArrowRight />
              </a>
              <a
                href={copy.hero.secondary.href}
                className="btn btn-ghost inline-flex h-[52px] items-center rounded-md px-6"
              >
                {copy.hero.secondary.label}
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
                // The portrait is the LCP element. `preload` alone makes a low-priority
                // request that waits behind the font preloads; high priority starts it at once
                // and keeps mobile Lighthouse LCP clear of the 2.5s line it otherwise straddles.
                preload
                fetchPriority="high"
                quality={95}
                sizes="(max-width: 760px) 90vw, 360px"
                placeholder="blur"
                className="object-cover"
              />
              <div className="absolute right-3.5 bottom-3.5 flex gap-1.5 drop-shadow-badge">
                {certifications.map((cert, i) => (
                  <Image
                    key={cert.name}
                    src={cert.badge}
                    alt={badgeAlt(cert)}
                    width={48}
                    height={48}
                    quality={95}
                    className="hero-badge block size-12 object-contain"
                    style={cssVars({ "--b": i })}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <ul
          aria-label={copy.hero.statsLabel}
          className="rise rise-5 reveal m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,150px),1fr))] gap-px overflow-hidden rounded-lg border border-line bg-line p-0 shadow-sm"
        >
          {profile.stats.map((stat) => (
            <li
              key={stat.label}
              className="flex flex-col gap-1.5 bg-surface px-[clamp(20px,2.6cqi,32px)] py-[clamp(18px,2.4cqi,28px)]"
            >
              <span className="grad-num display-heading text-[clamp(34px,3.6cqi,46px)] leading-none tabular-nums">
                <StatValue count={stat.count} suffix={stat.suffix} />
              </span>
              <span className="text-sm text-muted">{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
