import type { MetadataRoute } from "next";
import { clientConfig } from "@/config/clientConfig";

/**
 * Dynamic crawler directive synchronized with `clientConfig.isDemoMode`.
 * Blocks indexing across the entire site in Demo Mode and allows crawling
 * (with sitemap reference) automatically when flipped to `isDemoMode: false`.
 */
export default function robots(): MetadataRoute.Robots {
  if (clientConfig.isDemoMode) {
    // TEMPORARY: Allow automated audit access in Demo Mode — revert to disallow: "/" after Claude audit.
    return {
      rules: {
        userAgent: ["Claude-User", "Claude-Web", "ClaudeBot", "*"],
        allow: "/",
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
