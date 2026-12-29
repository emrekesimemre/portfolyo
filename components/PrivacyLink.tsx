import Link from "next/link";
import { privacyLinks, type Language } from "@/data/portfolio";

export default function PrivacyLink({ lang }: { lang: Language }) {
  const { href, label } = privacyLinks[lang];
  return (
    <Link className="privacy-link" href={href}>
      {label}
    </Link>
  );
}
