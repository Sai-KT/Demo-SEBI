import type { MetadataRoute } from "next";
import { clientConfig } from "@/config/clientConfig";
import { RESEARCH_BRIEFS } from "@/data/researchBriefs";

const PUBLIC_ROUTES = [
  "/",
  "/pricing",
  "/research",
  ...RESEARCH_BRIEFS.map((brief) => `/research/${brief.slug}`),
  "/investor-charter",
  "/complaints-data",
  "/grievance-redressal",
  "/disclosures",
  "/accessibility",
  "/contact",
  "/terms",
  "/privacy-policy",
] as const;

/**
 * Deterministic sitemap synchronized with `clientConfig.isDemoMode`.
 * Emits an empty urlset in Demo Mode and all 14 public routes once live.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (clientConfig.isDemoMode || !clientConfig.brand.websiteUrl) {
    return [];
  }

  const baseUrl = clientConfig.brand.websiteUrl.trim().replace(/\/$/, "");

  return PUBLIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route === "/" ? "" : route}`,
  }));
}
