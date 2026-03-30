import { DEFAULT_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/seo-config";
import { getSiteUrl } from "@/lib/site-url";

/**
 * WebSite + Organization JSON-LD for rich results eligibility.
 */
export function JsonLd() {
  const url = getSiteUrl();
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        name: SITE_NAME,
        description: DEFAULT_DESCRIPTION,
        url,
        inLanguage: "en",
        publisher: { "@id": `${url}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${url}/#organization`,
        name: SITE_NAME,
        url,
        description: SITE_TAGLINE,
      },
      {
        "@type": "TechArticle",
        "@id": `${url}/#article`,
        headline: `${SITE_NAME} — ${SITE_TAGLINE}`,
        description: DEFAULT_DESCRIPTION,
        url,
        inLanguage: "en",
        isPartOf: { "@id": `${url}/#website` },
        about: [
          { "@type": "Thing", name: "Layout thrashing" },
          { "@type": "Thing", name: "Browser rendering" },
          { "@type": "Thing", name: "Web performance" },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
