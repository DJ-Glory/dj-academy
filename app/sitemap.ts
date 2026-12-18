import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { CITIES } from "@/lib/cities";
import { ARTICLES } from "@/lib/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const main = ["", "/dj-course", "/fees", "/studio", "/certificate", "/about", "/contact", "/dj-simulator", "/dj-tools", "/dj-skill-test", "/learn"];
  return [
    ...main.map((p) => ({ url: SITE.url + p, lastModified: now, changeFrequency: "monthly" as const, priority: p === "" ? 1 : p === "/dj-course" ? 0.9 : 0.7 })),
    ...CITIES.map((c) => ({ url: `${SITE.url}/dj-course/${c.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...ARTICLES.map((a) => ({ url: `${SITE.url}/learn/${a.slug}`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
