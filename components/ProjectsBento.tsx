"use client";
import { ArrowUpRight, ArrowRight, Building2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/data/portfolio";
import { usePortfolio } from "./LanguageProvider";
import CaseStudySheet from "./CaseStudySheet";
import { ProjectArt, Tags } from "./ProjectArt";
import { reveal } from "./motion";

function spotlight(e: React.MouseEvent<HTMLElement>) {
  if (!matchMedia("(pointer: fine)").matches) return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", e.clientX - rect.left + "px");
  el.style.setProperty("--my", e.clientY - rect.top + "px");
}

export default function ProjectsBento() {
  const { t, lang, open, overlay } = usePortfolio();
  return (
    <>
      <motion.section {...reveal} id="work" tabIndex={-1}>
        <div className="section-title">
          <h2>
            {t.work}
            <sup>{String(projects.length).padStart(2, "0")}</sup>
          </h2>
        </div>
        <div className="bento grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12">
          {projects.map((p, i) => (
            <article
              className={
                "project " + (i < 3 ? "lg:col-span-4" : "lg:col-span-6")
              }
              key={p.id}
              onMouseMove={spotlight}
            >
              <ProjectArt id={p.id} />
              <div className="project-info">
                <h3>{p.name}</h3>
                <div className="meta">{p.role[lang]}</div>
                <p>{p.summary[lang]}</p>
                <Tags items={p.stack.slice(0, 3)} />
                <div className="project-actions">
                  <button
                    className="case-trigger"
                    onClick={() => open(i)}
                    aria-haspopup="dialog"
                    aria-label={t.study + " · " + p.name}
                  >
                    {t.study}
                    <ArrowRight aria-hidden="true" />
                  </button>
                  {p.url ? (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.live + " · " + p.name}
                    >
                      {t.live}
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  ) : (
                    <span>
                      <Building2 aria-hidden="true" />
                      {t.companyProduct}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </motion.section>
      <AnimatePresence>
        {typeof overlay === "number" && <CaseStudySheet index={overlay} />}
      </AnimatePresence>
    </>
  );
}
