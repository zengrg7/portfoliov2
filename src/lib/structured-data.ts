import { certifications } from "@/content/certifications";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { sameAs, site } from "@/content/site";
import { education } from "@/content/education";
import { skills } from "@/content/skills";
import { currentJob } from "./dates";

const absolute = (path: string) => new URL(path, site.url).toString();

/** schema.org ProfilePage with the Person as its main entity. */
export function profilePageJsonLd() {
  const currentEmployer = currentJob(experience)?.company;
  const personId = `${site.url}/#person`;
  const portraitId = `${site.url}/#portrait`;
  const { src: portrait } = profile.portrait;
  // Build time: the page is static, so it changes only when it is rebuilt.
  const dateModified = new Date().toISOString();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${site.url}/#profile`,
        url: site.url,
        name: site.title,
        description: site.description,
        inLanguage: "en",
        dateModified,
        isPartOf: { "@id": `${site.url}/#website` },
        primaryImageOfPage: { "@id": portraitId },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "ImageObject",
        "@id": portraitId,
        url: absolute(portrait.src),
        contentUrl: absolute(portrait.src),
        width: portrait.width,
        height: portrait.height,
        caption: profile.portrait.alt,
      },
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        givenName: site.givenName,
        familyName: site.familyName,
        jobTitle: site.jobTitle,
        description: site.description,
        url: site.url,
        image: { "@id": portraitId },
        mainEntityOfPage: { "@id": `${site.url}/#profile` },
        email: `mailto:${site.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: site.location.city,
          addressCountry: site.location.country,
        },
        sameAs,
        ...(currentEmployer ? { worksFor: { "@type": "Organization", name: currentEmployer } } : {}),
        hasOccupation: {
          "@type": "Occupation",
          name: site.jobTitle,
          occupationLocation: {
            "@type": "City",
            name: site.location.city,
            containedInPlace: { "@type": "Country", name: site.location.countryName },
          },
          skills: skills.flatMap((group) => group.items).join(", "),
        },
        alumniOf: education.map((entry) => ({ "@type": "EducationalOrganization", name: entry.school })),
        knowsAbout: skills.flatMap((group) => group.items),
        hasCredential: certifications.map((cert) => ({
          "@type": "EducationalOccupationalCredential",
          name: cert.name,
          credentialCategory: "certification",
          dateCreated: cert.issued,
          url: cert.url,
          recognizedBy: { "@type": "Organization", name: cert.issuer },
        })),
      },
    ],
  };
}

/** Serialise JSON-LD safely for an inline <script>. */
export function toJsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
