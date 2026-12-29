import ServicePage, { serviceMetadata } from "../ServicePage";

const slug = "balikesir-web-tasarim";
export const metadata = serviceMetadata(slug);

export default function Page() {
  return <ServicePage slug={slug} />;
}
