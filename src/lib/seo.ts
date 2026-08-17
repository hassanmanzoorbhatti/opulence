// Central SEO/brand constants. When the project is published or a custom
// domain is added, set BASE_URL to the canonical origin (no trailing slash).
export const SITE = {
  name: "Opulence Transport",
  legalName: "Opulence Transport Ltd",
  tagline: "Manchester & Liverpool Chauffeur Service",
  email: "info@opulencetransport.co.uk",

  // TODO: set once the project has a domain (e.g. "https://opulencetransport.co.uk").
  baseUrl: "",
  ogImagePath: "/og-cover.jpg",
  address: {
    city: "Manchester",
    region: "Greater Manchester",
    country: "GB",
  },
  sameAs: [
    // TODO: add real social URLs when available.
  ],
};

export function absUrl(path: string) {
  // Relative when no base URL is set — crawlers resolve against the request host.
  return SITE.baseUrl ? `${SITE.baseUrl}${path.startsWith("/") ? path : `/${path}`}` : path;
}

export const OG_IMAGE = absUrl(SITE.ogImagePath);
