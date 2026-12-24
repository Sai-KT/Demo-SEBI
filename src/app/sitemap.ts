import type { MetadataRoute } from "next";
import { clientConfig } from "@/config/clientConfig";

const PUBLIC_ROUTES = [
  "/",
  "/pricing",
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
 * Emits an empty urlset in Demo Mode and all 10 public routes once live.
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
