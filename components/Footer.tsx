"use client";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { profile, socialLinks } from "@/data/portfolio";
import { Commands, Preferences, CopyButton } from "./Controls";
import { usePortfolio } from "./LanguageProvider";

export default function Footer() {
  const { t } = usePortfolio();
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
        <span>
          © {profile.year} {profile.name}
        </span>
        <span>
          {profile.city}, {profile.country}
        </span>
        <div className="social-links">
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
