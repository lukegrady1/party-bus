import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.primaryDomain
    ? `https://${siteConfig.primaryDomain}`
    : "https://capecodpartybus.com";

  const routes = [
    "",
    "/fleet",
    "/occasions",
    "/pricing",
    "/gallery",
    "/about",
    "/faq",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));
}
