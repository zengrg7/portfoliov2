import { CursorGlow } from "@/components/layout/CursorGlow";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ScrollReveal } from "@/components/layout/ScrollReveal";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { About } from "@/components/sections/About";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { copy } from "@/content/copy";
import { profilePageJsonLd, toJsonLdScript } from "@/lib/structured-data";

export default function HomePage() {
  return (
    // The wrapper is the size container for cqi units and clips the full-bleed glows on both axes,
    // so the glow that bleeds below the last section adds no scroll space under the footer.
    <div className="@container relative isolate min-h-dvh overflow-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(profilePageJsonLd()) }} />
      <a className="skip-link" href="#main">
        {copy.skipLink}
      </a>
      <CursorGlow />
      <SiteHeader />
      <main id="main" className="[counter-reset:section]">
        <Hero />
        <div className="glows mx-auto max-w-[1280px] px-[clamp(16px,4cqi,48px)]">
          <About />
          <Experience />
          <Certifications />
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </div>
      </main>
      <SiteFooter />
      <ScrollReveal />
    </div>
  );
}
