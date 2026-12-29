import type { MetadataRoute } from "next";
import { profile, regions } from "@/data/portfolio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.url + "/" },
    ...regions.map(({ slug }) => ({ url: `${profile.url}/${slug}/` })),
  ];
}
