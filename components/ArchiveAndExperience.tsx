"use client";
import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { archive, education, experience } from "@/data/portfolio";
import { usePortfolio } from "./LanguageProvider";
import { reveal } from "./motion";

export default function ArchiveAndExperience() {
  const { t, lang } = usePortfolio();
  const [filter, setFilter] = useState(0);
  return (
    <>
      <motion.section {...reveal} id="experience" tabIndex={-1}>
        <div className="section-title">
          <h2>{t.nav[2]}</h2>
        </div>
        {experience.map((job) => (
          <article key={job.company} className="job">
            <div className="meta">{job.date[lang]}</div>
            <div>
              <h3>{job.company}</h3>
              <span lang="en">{job.role}</span>
            </div>
            <div>
              <p>{job.text[lang]}</p>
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
      <motion.section {...reveal} id="archive" tabIndex={-1}>
        <div className="section-title">
          <h2>{t.archive}</h2>
          <div className="filters">
            {t.filters.map((name, i) => (
              <button
                key={i}
                aria-pressed={filter === i}
                onClick={() => setFilter(i)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        {archive
          .filter((row) => !filter || row.category === filter)
          .map((row) => (
            <details key={row.name.tr}>
              <summary>
                <span>{row.name[lang]}</span>
                <small>{t.filters[row.category]}</small>
                <span className="meta">{row.year ?? ""}</span>
                <Plus />
              </summary>
              <p>
                {row.text[lang]}{" "}
                {row.url && (
                  <a href={row.url} target="_blank" rel="noopener noreferrer">
                    {t.preview}
                    <ArrowUpRight />
                  </a>
                )}
              </p>
            </details>
          ))}
      </motion.section>
    </>
  );
}
