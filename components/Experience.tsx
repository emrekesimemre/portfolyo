"use client";
import { Download } from "lucide-react";
import { cvFilename, cvLink } from "./portfolioLinks";
import { motion } from "framer-motion";
import { education, experience } from "@/data/portfolio";
import { usePortfolio } from "./LanguageProvider";
import { reveal } from "./motion";

export default function Experience() {
  const { t, lang } = usePortfolio();
  return (
    <motion.section {...reveal} id="experience" tabIndex={-1}>
      <div className="section-title">
        <h2>{t.nav[2]}</h2>
        <a
          href={cvLink}
          download={cvFilename}
          hrefLang="en"
          className="cv-link"
          type="application/pdf"
        >
          <Download aria-hidden="true" />
          {t.cv} <small>PDF · EN</small>
        </a>
      </div>
      {experience.map((job) => (
        <article key={job.company} className="job">
          <div className="meta">{job.date[lang]}</div>
          <div>
            <h3>{job.company}</h3>
            <span lang="en">{job.role}</span>
          </div>
          <div>
            {job.highlights ? (
              <ul className="job-highlights">
                {job.highlights[lang].map((item) => (
                  <li key={item}>{item}</li>
                ))}
                <li><strong>{job.quality[lang]}</strong></li>
              </ul>
            ) : (
              <p>{job.text[lang]}</p>
            )}
            <small lang="en">{job.tools.join(" · ")}</small>
          </div>
        </article>
      ))}
      <div className="education">
        <h3>{t.education}</h3>
        <div>
          {education[lang].map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
