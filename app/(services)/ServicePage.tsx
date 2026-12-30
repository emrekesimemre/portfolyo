import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  KeyRound,
  Mail,
  MessageCircle,
  Plus,
} from "lucide-react";
import { ProjectArt } from "@/components/ProjectArt";
import PrivacyLink from "@/components/PrivacyLink";
import RegionLinks from "@/components/RegionLinks";
import { RegionalThemeButton } from "@/components/ThemeButton";
import {
  dictionary,
  profile,
  projects,
  regionalContent,
  regions,
  serviceAreas,
  services,
} from "@/data/portfolio";
import "./services.css";

type Slug = keyof typeof regionalContent;

function getRegion(slug: Slug) {
  const region = regions.find((entry) => entry.slug === slug)!;
  return {
    ...region,
    ...regionalContent[slug],
    url: `${profile.url}/${slug}/`,
  };
}

export function serviceMetadata(slug: Slug): Metadata {
  const page = getRegion(slug);
  const title = `${page.title} | ${profile.name}`;
  const description = page.description;
  const images = [
    { url: "/share.png", width: 1200, height: 630, alt: profile.name },
  ];
  return {
    title,
    description,
    alternates: { canonical: page.url },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      siteName: profile.name,
      title,
      description,
      url: page.url,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

function ContactLinks({
  mail,
  showEmail = false,
}: {
  mail: string;
  showEmail?: boolean;
}) {
  return (
    <div className="service-contact">
      <a
        className="btn primary"
        href={services.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle aria-hidden="true" /> {services.whatsapp}
      </a>
      <a className="btn frame" href={mail}>
        <Mail aria-hidden="true" />{" "}
        {showEmail ? profile.email : services.contact}
      </a>
    </div>
  );
}

export default function ServicePage({ slug }: { slug: Slug }) {
  const page = getRegion(slug);
  const mail = `mailto:${profile.email}?subject=${encodeURIComponent(page.title)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: page.title,
        description: page.description,
        url: page.url,
        areaServed: page.slug === regions[0].slug ? serviceAreas : [page.name],
        provider: {
          "@type": "Person",
          "@id": profile.url + "/#person",
          name: profile.name,
          email: profile.email,
          sameAs: [profile.googleProfileUrl],
          url: profile.url + "/",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: services.portfolio,
            item: profile.url + "/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: page.title,
            item: page.url,
          },
        ],
      },
    ],
  };
  return (
    <div className="service-page wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="service-bar">
        <Link href="/" className="service-back">
          <ArrowLeft /> {services.back}
        </Link>
        <RegionalThemeButton />
      </div>
      <main>
        <div className="service-intro">
          <div>
            <p className="meta">
              {profile.name} · {services.role}
            </p>
            <h1>{page.title}</h1>
            <p>{page.intro}</p>
            <ContactLinks mail={mail} />
          </div>
          <ul className="frame service-options">
            {page.examples.map(([heading, text]) => (
              <li key={heading}>
                <Check aria-hidden="true" />
                <div>
                  <h2>{heading}</h2>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <section>
          <h2 className="section-title">{services.examples}</h2>
          <div className="service-references bento">
            {projects.map((project) =>
              project.freelance && project.url ? (
                <a
                  key={project.id}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="frame"
                >
                  <ProjectArt id={project.id} />
                  <span>
                    {project.name}
                    <ArrowUpRight />
                  </span>
                </a>
              ) : null,
            )}
          </div>
        </section>
        <section>
          <h2 className="section-title">{services.process}</h2>
          <ol className="service-steps bento">
            {services.steps.map(([heading, text], i) => (
              <li key={heading}>
                <span className="meta" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3>{heading}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <p className="service-ownership frame">
            <KeyRound />
            {services.ownership}
          </p>
        </section>
        <section className="service-faq">
          <h2>{services.questions}</h2>
          <div>
            {page.faq.map(([question, answer]) => (
              <details key={question} name="faq">
                <summary>
                  {question}
                  <Plus aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer>
        <h2>{services.closing}</h2>
        <p>
          {services.message}{" "}
          <a className="google-profile" href={profile.googleProfileUrl}>
            {dictionary.tr.googleProfile}
          </a>
        </p>
        <ContactLinks mail={mail} showEmail />
        <div className="service-bar">
          <Link href="/" className="service-back">
            <ArrowLeft />
            {profile.name}
          </Link>
          <PrivacyLink lang="tr" />
          <RegionLinks current={page.slug} />
        </div>
      </footer>
    </div>
  );
}
