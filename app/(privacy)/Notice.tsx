import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { RegionalThemeButton } from "@/components/ThemeButton";
import {
  privacy,
  privacyLinks,
  profile,
  type Language,
} from "@/data/portfolio";
import { analyticsToken } from "../analytics";

export function noticeMetadata(lang: Language): Metadata {
  const title = privacy.title[lang] + " | " + profile.name;
  const description = privacy.introduction[lang];
  const url = privacyLinks[lang].href;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { tr: privacyLinks.tr.href, en: privacyLinks.en.href },
    },
    openGraph: {
      title,
      description,
      url,
      locale: lang === "tr" ? "tr_TR" : "en_US",
      type: "website",
    },
    twitter: { title, description, card: "summary" },
  };
}

export default function Notice({ lang }: { lang: Language }) {
  const other = lang === "tr" ? "en" : "tr";
  const sections = [...privacy.sections];
  sections.splice(2, 0, {
    heading: privacy.analytics,
    body: analyticsToken ? privacy.enabled : privacy.disabled,
  });
  return (
    <main lang={lang} className="wrap py-8">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-5 text-sm">
          <Link className="mr-auto flex items-center gap-2" href="/">
            <ArrowLeft />
            {privacy.back[lang]}
          </Link>
          <Link href={privacyLinks[other].href} lang={other} hrefLang={other}>
            {other === "tr" ? "Türkçe" : "English"}
          </Link>
          <RegionalThemeButton lang={lang} />
        </div>
        <article className="frame my-10 p-6 sm:p-12">
          <h1 className="mt-0">{privacy.title[lang]}</h1>
          <p>{privacy.introduction[lang]}</p>
          {sections.map(({ heading, body }) => (
            <div key={heading[lang]} className="mt-8">
              <h2 className="mb-3 text-xl">{heading[lang]}</h2>
              <p>{body[lang]}</p>
            </div>
          ))}
          <a
            className="mt-5 inline-block underline underline-offset-4"
            href={"mailto:" + profile.email}
          >
            {profile.email}
          </a>
        </article>
      </div>
    </main>
  );
}
