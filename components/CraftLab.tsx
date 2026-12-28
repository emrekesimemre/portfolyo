"use client";
import { motion, LayoutGroup } from "framer-motion";
import SmartSearch from "./SmartSearch";
import { spring, reveal } from "./motion";
import { usePortfolio } from "./LanguageProvider";
import { demoLink } from "./portfolioLinks";
import { ShareLink } from "./Controls";
import IdempotencyDemo from "./IdempotencyDemo";
import LiveSync from "./LiveSync";

export default function CraftLab() {
  const { t, tab, setTab } = usePortfolio();
  const demos = [SmartSearch, IdempotencyDemo, LiveSync];
  const Demo = demos[tab];
  return (
    <motion.section {...reveal} id="lab" tabIndex={-1}>
      <div className="section-title">
        <div>
          <div className="lab-title">
            <h2 lang="en">{t.lab}</h2>
            <ShareLink key={tab} href={demoLink(tab)} />
          </div>
          <p className="lab-summary">{t.labSummary}</p>
        </div>
      </div>
      <div className="lab frame">
        <LayoutGroup id="lab">
          <div role="tablist" aria-label={t.lab} className="tabs">
            {t.tabs.map((name, i) => (
              <button
                role="tab"
                key={i}
                id={"tab-" + i}
                aria-selected={tab === i}
                tabIndex={tab === i ? 0 : -1}
                aria-controls="demo"
                onClick={() => setTab(i)}
                onKeyDown={(e) => {
                  const key = [
                    "ArrowRight",
                    "ArrowLeft",
                    "Home",
                    "End",
                  ].indexOf(e.key);
                  if (key === -1) return;
                  e.preventDefault();
                  const n = demos.length;
                  const next = [(i + 1) % n, (i + n - 1) % n, 0, n - 1][key];
                  setTab(next);
                  document.getElementById("tab-" + next)?.focus();
                }}
              >
                {tab === i && (
                  <motion.span layoutId="selected" transition={spring} />
                )}
                <b>0{i + 1}</b>
                {name}
              </button>
            ))}
          </div>
        </LayoutGroup>
        <motion.div
          key={tab}
          role="tabpanel"
          id="demo"
          aria-labelledby={"tab-" + tab}
          initial={{ opacity: 0.8, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="demo-description">{t.descriptions[tab]}</p>
          <Demo />
        </motion.div>
      </div>
    </motion.section>
  );
}
