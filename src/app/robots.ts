import type { MetadataRoute } from "next";
import { clientConfig } from "@/config/clientConfig";

/**
 * Dynamic crawler directive synchronized with `clientConfig.isDemoMode`.
 * Blocks indexing across the entire site in Demo Mode and allows crawling
 * (with sitemap reference) automatically when flipped to `isDemoMode: false`.
 */
export default function robots(): MetadataRoute.Robots {
  if (clientConfig.isDemoMode) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  const baseUrl = clientConfig.brand.websiteUrl?.trim().replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(baseUrl ? { sitemap: `${baseUrl}/sitemap.xml` } : {}),
  };
}
