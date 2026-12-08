import type { MetadataRoute } from "next";
import { groups, site } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/ochrana-osobnich-udaju", ...groups.map((g) => `/skupiny/${g.id}`)].map((p) => ({ url: site.url + p }));
}
