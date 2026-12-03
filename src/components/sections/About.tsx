import { profile } from "@/content/profile";

export function About() {
  return (
    <section id="about" aria-labelledby="about-h" className="flex flex-wrap gap-x-16 gap-y-6 pt-[clamp(72px,9cqi,128px)]">
      <div className="flex flex-[0_1_380px] flex-col gap-3">
        <span className="section-num text-xs font-semibold tracking-[0.12em] text-accent uppercase">
          {profile.about.since}
        </span>
        <h2 id="about-h" className="m-0 font-display text-[clamp(36px,4.5cqi,56px)] leading-none font-semibold tracking-[-0.02em]">
          About
        </h2>
      </div>
      <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-5 text-lg leading-[1.65]">
        <p className="m-0 max-w-[64ch]">{profile.about.lead}</p>
        <p className="m-0 max-w-[64ch] text-muted">{profile.about.body}</p>
      </div>
    </section>
  );
}
