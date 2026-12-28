"use client";
import { motion } from "framer-motion";
import {
  Braces,
  Database,
  PanelsTopLeft,
  Radio,
  ShieldCheck,
} from "lucide-react";
import { technologies } from "@/data/portfolio";
import { usePortfolio } from "./LanguageProvider";
import { reveal } from "./motion";

const icons = {
  core: Braces,
  data: Database,
  ui: PanelsTopLeft,
  browser: Radio,
  quality: ShieldCheck,
};

export default function TechStack() {
  const { t, lang } = usePortfolio();
  return (
    <motion.section {...reveal} id="stack" tabIndex={-1}>
      <div className="section-title">
        <div>
          <h2>{t.stack}</h2>
          <p className="stack-key">{t.focusLabel}</p>
        </div>
      </div>
      <div className="tech bento">
        {technologies.map(({ id, title, note, focus, tools }) => {
          const Icon = icons[id];
          return (
            <article
              className="frame tech-card"
              key={id}
              tabIndex={0}
              aria-labelledby={"group-" + id}
            >
              <div className="tech-symbol">
                <Icon aria-hidden="true" />
              </div>
              <h3 id={"group-" + id}>{title[lang]}</h3>
              <p>{note[lang]}</p>
              <ul lang="en">
                {focus.map((tool) => (
                  <li className="main-tool" key={tool}>
                    <span className="sr-only" lang={lang}>
                      {t.focusLabel}{" "}
                    </span>
                    {tool}
                  </li>
                ))}
                {tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </motion.section>
  );
}
