import type { MetadataRoute } from "next";
import { blog, posts, profile, regions } from "@/data/portfolio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.url + "/" },
    ...[blog, ...posts].flatMap(({ path }) =>
      Object.values(path).map((href) => ({ url: profile.url + href })),
    ),
    ...regions.map(({ slug }) => ({ url: `${profile.url}/${slug}/` })),
  ];
}
