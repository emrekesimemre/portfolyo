import Link from "next/link";
import { profile, regionalContent, regions, services } from "@/data/portfolio";

export default function RegionLinks({ current }: { current?: string }) {
  return (
    <div className="region-links">
      {services.label}:{" "}
      {regions.map(({ slug, name }, index) => (
        <span key={slug}>
          {index > 0 && " · "}
          <Link
            href={`/${slug}/`}
            aria-current={slug === current ? "page" : undefined}
          >
            {name === profile.district ? regionalContent[slug].title : name}
          </Link>
        </span>
      ))}
    </div>
  );
}
