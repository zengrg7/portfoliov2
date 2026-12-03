import { certifications } from "@/content/certifications";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { site } from "@/content/site";
import { education, skills } from "@/content/skills";

const absolute = (path: string) => new URL(path, site.url).toString();

/** schema.org ProfilePage with the Person as its main entity. */
export function profilePageJsonLd() {
  const currentEmployer = experience[0]?.company;
  const personId = `${site.url}/#person`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${site.url}/#profile`,
        url: site.url,
        name: site.title,
        description: site.description,
        isPartOf: { "@id": `${site.url}/#website` },
        mainEntity: { "@id": personId },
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
        image: absolute(profile.portrait.src.src),
        email: `mailto:${site.email}`,
        address: { "@type": "PostalAddress", addressCountry: site.location.country },
        sameAs: site.sameAs,
        ...(currentEmployer ? { worksFor: { "@type": "Organization", name: currentEmployer } } : {}),
        alumniOf: education.map((entry) => ({ "@type": "EducationalOrganization", name: entry.school })),
        knowsAbout: skills.flatMap((group) => group.items),
        hasCredential: certifications.map((cert) => ({
          "@type": "EducationalOccupationalCredential",
          name: cert.name,
          credentialCategory: "certification",
          dateCreated: cert.issuedISO,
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
