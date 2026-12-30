"use client";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import Link from "next/link";
import { blog, profile, socialLinks } from "@/data/portfolio";
import { Commands, Preferences, CopyButton } from "./Controls";
import PrivacyLink from "./PrivacyLink";
import RegionLinks from "./RegionLinks";
import { usePortfolio } from "./LanguageProvider";

export default function Footer() {
  const { t, lang } = usePortfolio();
  return (
    <footer id="contact" tabIndex={-1} className="wrap">
      <h2>{t.closing}</h2>
      <div className="actions">
        <CopyButton />
        <a className="btn primary" href={"mailto:" + profile.email}>
          {t.send}
          <ArrowUpRight />
        </a>
      </div>
      <div className="footline">
        <div>
          © {profile.year} {profile.name}
          <PrivacyLink lang={lang} />
        </div>
        <div className="location">
          {profile.district}, {profile.city}, {profile.country}
          {" · "}
          <a className="google-profile" href={profile.googleProfileUrl}>
            {t.googleProfile}
          </a>
          {lang === "tr" && <RegionLinks />}
        </div>
        <div className="social-links">
          <Link href={blog.path[lang]}>Blog</Link>
          {socialLinks.map(({ label, url }) => (
            <a key={label} href={url} target="_blank" rel="noopener noreferrer">
              {label}
              <ArrowUpRight />
            </a>
          ))}
        </div>
        <div className="utilities">
          <Commands />
          <Preferences />
          <a className="icon" href="#top" aria-label={t.top}>
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
