"use client";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { motion } from "framer-motion";
import { projects } from "@/data/portfolio";
import { usePortfolio } from "./LanguageProvider";
import { Dialog } from "./Controls";
import { ProjectArt, Tags } from "./ProjectArt";

export default function CaseStudySheet({ index }: { index: number }) {
  const { t, lang, open } = usePortfolio();
  const scroller = useRef<HTMLDivElement>(null);
  const project = projects[index];
  return (
    <Dialog kind="sheet" label={project.name}>
      <div className="sheet-head meta">
        {t.study} / 0{index + 1}
      </div>
      <div className="sheet-body" ref={scroller} tabIndex={0}>
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <ProjectArt id={project.id} name={project.name} />
          <h2 aria-live="polite">{project.name}</h2>
          <p>{project.role[lang]}</p>
          {project.detail[lang].map((text, i) => (
            <div key={i}>
              <h3>{t.parts[i]}</h3>
              <p>{text}</p>
            </div>
          ))}
          <h3>{t.parts[3]}</h3>
          <Tags items={project.stack} />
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
        {t.next}
        <ArrowRight />
      </button>
    </Dialog>
  );
}
