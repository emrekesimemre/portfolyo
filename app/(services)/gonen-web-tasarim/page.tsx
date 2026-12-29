import ServicePage, { serviceMetadata } from "../ServicePage";

const slug = "gonen-web-tasarim";
export const metadata = serviceMetadata(slug);

export default function Page() {
  return <ServicePage slug={slug} />;
}
