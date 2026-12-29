import { Blog, blogMetadata } from "./Blog";

export const metadata = blogMetadata({ lang: "tr" });

export default function Page() {
  return <Blog lang="tr" />;
}
