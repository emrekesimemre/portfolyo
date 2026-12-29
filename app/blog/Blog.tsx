import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MessageCircle } from "lucide-react";
import { blog, posts, profile, services, type Language } from "@/data/portfolio";
import { RegionalThemeButton } from "@/components/ThemeButton";
import PrivacyLink from "@/components/PrivacyLink";
import "./blog.css";

type Post = (typeof posts)[number];
type View = { lang: Language; post?: Post };

export const pages: View[] = (["tr", "en"] as const).flatMap((lang) => [
  { lang },
  ...posts.map((post) => ({ lang, post })),
]);

export function blogMetadata({ lang, post }: View): Metadata {
  const page = post ?? blog;
  const title = page.title[lang] + " | " + profile.name;
  const description = page.intro[lang];
  const images = ["/share.png"];
  return {
    title, description,
    alternates: { canonical: page.path[lang], languages: page.path },
    openGraph: {
      title, description, images, url: page.path[lang],
      locale: lang === "tr" ? "tr_TR" : "en_US",
      type: post ? "article" : "website",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function Blog({ lang, post }: View) {
  const other = lang === "tr" ? "en" : "tr";
  const page = post ?? blog;
  return (
    <main className="journal" lang={lang}>
      <nav>
        <Link href={post ? blog.path[lang] : "/"}>
          <ArrowLeft size={18} /> {post ? "Blog" : profile.name}
        </Link>
        <Link href={page.path[other]} hrefLang={other} lang={other}>
          {other === "en" ? "English" : "Türkçe"}
        </Link>
        <RegionalThemeButton lang={lang} />
      </nav>
      <div className="meta">{profile.name} · Blog</div>
      <h1>{page.title[lang]}</h1>
      <p className="lead">{page.intro[lang]}</p>
      {post ? (
        <article>
          {post.sections.map(({ heading, body }) => (
            <div key={heading.tr}>
              <h2>{heading[lang]}</h2>
              <p>{body[lang]}</p>
            </div>
          ))}
          <div className="frame">
            <p>{blog.prompt[lang]}</p>
            <a className="btn primary" href={services.whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} /> {blog.contact[lang]}
            </a>
          </div>
        </article>
      ) : posts.map((item) => (
        <Link className="frame entry" key={item.path.tr} href={item.path[lang]}>
          <ArrowUpRight aria-hidden="true" />
          <h2>{item.title[lang]}</h2>
          <p>{item.intro[lang]}</p>
        </Link>
      ))}
      <nav>
        <Link href="/">{profile.name}</Link>
        <PrivacyLink lang={lang} />
      </nav>
    </main>
  );
}
