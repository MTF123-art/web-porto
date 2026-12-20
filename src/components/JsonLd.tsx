import { PORTFOLIO_DATA, PROFILE_LINKS } from "@/data/portfolio";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export function JsonLd() {
  const projects = PORTFOLIO_DATA.en.projects.items;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: SITE_NAME,
        alternateName: "muqtafi.",
        jobTitle: "Full Stack & Mobile Developer",
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        email: `mailto:${PROFILE_LINKS.email}`,
        telephone: PROFILE_LINKS.phoneDisplay,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Sumenep",
          addressRegion: "East Java",
          addressCountry: "ID",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Universitas KH. Bahaudin Mudhary Madura",
        },
        award:
          "1st Place, Government Governance Category, Anugerah Inovasi Daerah (AID) Kabupaten Sumenep 2025",
        knowsAbout: [
          "PHP",
          "Laravel",
          "Filament",
          "Livewire",
          "Alpine.js",
          "Tailwind CSS",
          "JavaScript",
          "REST API",
          "Flutter",
          "Dart",
          "ESP32",
          "IoT Integration",
          "MySQL",
          "PostgreSQL",
        ],
        sameAs: [PROFILE_LINKS.linkedinUrl, PROFILE_LINKS.githubUrl].filter(
          Boolean
        ),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${SITE_NAME} — Full Stack & Mobile Developer`,
        description: SITE_DESCRIPTION,
        inLanguage: ["en", "id"],
        author: {
          "@id": `${SITE_URL}/#person`,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#projects`,
        name: "Selected Software Engineering Projects",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: project.title,
            description: project.description,
            programmingLanguage: project.stack,
            ...(project.liveUrl ? { url: project.liveUrl } : {}),
            ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
            author: {
              "@id": `${SITE_URL}/#person`,
            },
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
