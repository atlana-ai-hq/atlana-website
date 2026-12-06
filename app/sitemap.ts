import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/atlana", "/moons", "/constellations", "/changelog", "/changelog/atlana", "/changelog/moons", "/changelog/constellations"].map((p) => ({ url: `${siteUrl}${p}` }));
}
