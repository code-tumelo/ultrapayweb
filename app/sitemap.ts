import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/company";

const paths = ["", "/about", "/ultra-pay-south-africa-global-fintech-journey", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
