import type { MetadataRoute } from "next";
import { CITIES, MODELS } from "@/lib/data";
import { abs } from "@/lib/site";

const UPDATED = new Date("2026-12-13");

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") =>
    ({ url: abs(path), lastModified: UPDATED, changeFrequency, priority });
  return [
    page("/", 1, "weekly"),
    page("/trucks", 0.9, "weekly"),
    page("/buy-used-eicher-truck", 0.8),
    page("/contact", 0.8),
    ...MODELS.map((m) => page(`/${m.slug}`, 0.8)),
    ...CITIES.map((c) => page(`/${c.slug}`, 0.8)),
    page("/gu", 0.9, "weekly"),
    page("/about", 0.6),
    page("/privacy", 0.3, "yearly"),
    page("/terms", 0.3, "yearly"),
  ];
}
