"use client";
import { ArrowRight, ArrowUpRight, ListChecks } from "lucide-react";
import { useRef } from "react";
import { motion } from "framer-motion";
import { projects } from "@/data/portfolio";
import { usePortfolio } from "./LanguageProvider";
import { projectLink } from "./portfolioLinks";
import { Dialog, ShareLink } from "./Controls";
import { ProjectArt, Tags } from "./ProjectArt";

export default function CaseStudySheet({ index }: { index: number }) {
  const { t, lang, open, navigate } = usePortfolio();
  const scroller = useRef<HTMLDivElement>(null);
  const project = projects[index];
  return (
    <Dialog kind="sheet" label={project.name}>
      <div className="sheet-head meta">
        {t.study} / 0{index + 1}
        <ShareLink key={index} href={projectLink(index)} />
      </div>
      <div
        className="sheet-body"
        role="region"
        aria-label={project.name}
        ref={scroller}
        tabIndex={0}
      >
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <ProjectArt id={project.id} detail />
          <h2 aria-live="polite">{project.name}</h2>
          <p>
            {project.role[lang]}
            {project.year && " · " + project.year}
          </p>
          {project.detail[lang].map((text, i) => (
            <div key={i}>
              <h3>{project.headings?.[lang][i] ?? t.parts[i]}</h3>
              <p>{text}</p>
            </div>
          ))}
          <div className="check-scenario">
            <h3>
              <ListChecks aria-hidden="true" />
              {t.checkCase}
            </h3>
            <p>{project.check[lang]}</p>
          </div>
          <h3>{t.parts[3]}</h3>
          <Tags items={project.stack} />
          {project.id === "daxap" && (
            <div className="case-demo">
              <p>{t.demoNote}</p>
              <button
                className="btn primary try-sync"
                onClick={() => navigate("lab", 2)}
              >
                {t.trySync}
                <ArrowRight />
              </button>
            </div>
          )}
          {project.url && (
            <a
              className="btn primary"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.visit}
              <ArrowUpRight />
            </a>
          )}
        </motion.div>
      </div>
      <button
        className="next"
        onClick={() => {
          open((index + 1) % projects.length);
          scroller.current?.scrollTo({ top: 0, behavior: "instant" });
          scroller.current?.focus({ preventScroll: true });
        }}
      >
        <span>
          <small>{t.next}</small>
          {projects[(index + 1) % projects.length].name}
        </span>
        <ArrowRight />
      </button>
    </Dialog>
  );
}
