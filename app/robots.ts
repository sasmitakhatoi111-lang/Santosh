import type { MetadataRoute } from "next";
import { toAbsoluteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/community", "/q/", "/t/", "/u/", "/search"],
      disallow: ["/api/"]
    },
    sitemap: toAbsoluteUrl("/sitemap.xml")
  };
}
