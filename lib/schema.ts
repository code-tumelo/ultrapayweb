import { COMPANY, SITE_URL } from "@/lib/company";

// Structured data for search engines. It tells them who runs UltraPay and isn't shown on the page.
const orgId = `${SITE_URL}/#organization`;

export const andile = {
  "@type": "Person",
  "@id": `${SITE_URL}/about#andile-mtshemla`,
  name: "Andile Austin Mtshemla",
  alternateName: "Andile Mtshemla",
  jobTitle: "Founder and CEO",
  image: `${SITE_URL}/story/andile-mtshemla.jpg`,
  url: `${SITE_URL}/about`,
  worksFor: { "@id": orgId },
};

export const tumelo = {
  "@type": "Person",
  "@id": `${SITE_URL}/about#tumelo-moletsane`,
  name: "Tumelo Moletsane",
  jobTitle: "Chief Technology Officer",
  image: `${SITE_URL}/story/tumelo-moletsane-cto.jpg`,
  url: `${SITE_URL}/about`,
  worksFor: { "@id": orgId },
};

export const organization = {
  "@type": "Organization",
  "@id": orgId,
  name: COMPANY.brand,
  alternateName: ["Ultra Pay", "Ultra Pay Global Systems"],
  legalName: COMPANY.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/ultrapay-logo.png`,
  email: COMPANY.email,
  founder: { "@id": andile["@id"] },
  employee: [{ "@id": andile["@id"] }, { "@id": tumelo["@id"] }],
};

export function graph(...items: object[]) {
  return { "@context": "https://schema.org", "@graph": [organization, andile, tumelo, ...items] };
}
