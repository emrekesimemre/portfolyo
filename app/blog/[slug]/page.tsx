import { notFound } from "next/navigation";
import { blog } from "@/data/portfolio";
import { Blog, blogMetadata, pages } from "../Blog";

const routes = pages.map((view) => ({
  view,
  slug: (view.post ?? blog).path[view.lang].split("/")[2],
})).filter(({ slug }) => slug);

export function generateStaticParams() {
  return routes.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function resolvePage({ params }: Props) {
  const { slug } = await params;
  return routes.find((route) => route.slug === slug)?.view ?? notFound();
}

export async function generateMetadata(props: Props) {
  return blogMetadata(await resolvePage(props));
}

export default async function Page(props: Props) {
  return <Blog {...await resolvePage(props)} />;
}
