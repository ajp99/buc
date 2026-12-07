import type { MetadataRoute } from "next";
import { STANDARDS } from "@/content/site";
import { SITE_URL } from "@/lib/seo";
import { courseHref } from "@/lib/site-nav";

const PATHS = ["/", "/about", "/courses", "/admissions", "/faq", "/resources", "/notices", "/gallery", "/careers", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PATHS, ...STANDARDS.map(courseHref)].map((path) => ({
    url: new URL(path, SITE_URL).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
