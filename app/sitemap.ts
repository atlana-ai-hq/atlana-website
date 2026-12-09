import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/station", "/moons", "/constellations", "/basalto", "/changelog", "/changelog/station", "/changelog/moons", "/changelog/constellations", "/changelog/basalto"].map((p) => ({ url: `${siteUrl}${p}` }));
}
