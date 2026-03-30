import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/community", "/q/", "/t/", "/u/", "/search"],
      disallow: ["/api/"]
    },
    sitemap: "https://fokoro.com/sitemap.xml"
  };
}
