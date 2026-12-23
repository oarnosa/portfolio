import { degree, links, site } from "@/lib/data";

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: site.url,
  mainEntity: {
    "@type": "Person",
    name: site.name,
    jobTitle: site.jobTitle,
    url: site.url,
    sameAs: [links.linkedin, links.github],
    alumniOf: { "@type": "CollegeOrUniversity", name: degree.school },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: degree.name,
    },
  },
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps a value from closing the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(profile).replace(/</g, "\\u003c"),
      }}
    />
  );
}
