"use client";
import { motion } from "framer-motion";
import { technologies } from "@/data/portfolio";
import { usePortfolio } from "./LanguageProvider";
import { reveal } from "./motion";

export default function TechStack() {
  const { t } = usePortfolio();
  return (
    <motion.section {...reveal} id="stack" tabIndex={-1}>
      <div className="section-title">
        <h2>{t.stack}</h2>
      </div>
      <div className="tech">
        {technologies.map((group, i) => (
          <div key={i}>
            <h3>{t.groups[i]}</h3>
            <ul lang="en">
              {group.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
