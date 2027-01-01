import type { MetadataRoute } from "next";

const base = "https://psychontario.ca";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/nova", "/breathwork", "/cannabis", "/resources"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));
}
