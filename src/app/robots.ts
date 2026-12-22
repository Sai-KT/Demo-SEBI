import type { MetadataRoute } from "next";
import { clientConfig } from "@/config/clientConfig";

/**
 * Dynamic crawler directive synchronized with `clientConfig.isDemoMode`.
 * Blocks indexing across the entire site in Demo Mode and allows crawling
 * automatically when flipped to `isDemoMode: false` for a live client launch.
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

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
  };
}
