"use client";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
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
            <sup>0{projects.length}</sup>
          </h2>
          <a href="#archive">
            {t.all}
            <ArrowDownRight />
          </a>
        </div>
        <div className="bento grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12">
          {projects.map((p, i) => (
            <article
              className={
                "project " +
                ([0, 3, 4].includes(i) ? "lg:col-span-7" : "lg:col-span-5")
              }
              key={p.id}
              onMouseMove={spotlight}
            >
              <ProjectArt id={p.id} name={p.name} />
              <div className="project-info">
                <h3>
                  <button onClick={() => open(i)} aria-haspopup="dialog">
                    {p.name}
                    <span>
                      <ArrowUpRight />
                    </span>
                  </button>
                </h3>
                <div className="meta">{p.role[lang]}</div>
                <p>{p.summary[lang]}</p>
                <Tags items={p.stack.slice(0, 3)} />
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
