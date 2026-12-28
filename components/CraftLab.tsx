"use client";
import { useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  LayoutGroup,
} from "framer-motion";
import { Move, RotateCcw } from "lucide-react";
import { spring, reveal } from "./motion";
import { usePortfolio } from "./LanguageProvider";
import { CopyButton } from "./Controls";
import RouteEngine from "./RouteEngine";
import LiveSync from "./LiveSync";

const params = [
  ["stiffness", 100, 600, 1],
  ["damping", 8, 45, 1],
  ["mass", 0.5, 2, 0.1],
] as const;

function SpringDemo() {
  const { t } = usePortfolio();
  const [settings, set] = useState({ stiffness: 380, damping: 32, mass: 0.9 });
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const constraints = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const transition = { ...spring, ...settings };
  function bounce() {
    const offset = Math.min(95, (constraints.current?.clientWidth ?? 200) / 4);
    x.jump(reduced ? 8 : offset);
    animate(x, 0, reduced ? { duration: 0.1 } : transition);
  }
  const snippet = `transition={{ type: "spring", stiffness: ${settings.stiffness}, damping: ${settings.damping}, mass: ${settings.mass} }}`;
  return (
    <>
      <div className="lab-layout">
        <div className="playfield" ref={constraints}>
          <div className="target" />
          <motion.button
            className="tile"
            drag
            dragConstraints={constraints}
            dragElastic={0.08}
            dragMomentum={false}
            style={{ x, y }}
            aria-label={t.spring}
            onTap={bounce}
            onDragEnd={(_, info) => {
              animate(
                x,
                0,
                reduced
                  ? { duration: 0.1 }
                  : { ...transition, velocity: info.velocity.x },
              );
              animate(
                y,
                0,
                reduced
                  ? { duration: 0.1 }
                  : { ...transition, velocity: info.velocity.y },
              );
            }}
          >
            <Move />
          </motion.button>
        </div>
        <div className="sliders">
          <div>
            <p>{t.spring}</p>
            <button
              className="icon"
              aria-label={t.reset}
              title={t.reset}
              onClick={() => set({ stiffness: 380, damping: 32, mass: 0.9 })}
            >
              <RotateCcw />
            </button>
          </div>
          {params.map(([name, min, max, step]) => (
            <label key={name} lang="en">
              {name}
              <output>{settings[name]}</output>
              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={settings[name]}
                onChange={(e) =>
                  set({ ...settings, [name]: e.target.valueAsNumber })
                }
              />
            </label>
          ))}
        </div>
      </div>
      <CopyButton code={snippet} />
    </>
  );
}

export default function CraftLab() {
  const { t, tab, setTab } = usePortfolio();
  const demos = [SpringDemo, RouteEngine, LiveSync];
  const Demo = demos[tab];
  function select(index: number) {
    setTab(index);
    history.replaceState(
      null,
      "",
      location.pathname + (index === 2 ? "?demo=sync" : "") + "#lab",
    );
  }
  return (
    <motion.section {...reveal} id="lab" tabIndex={-1}>
      <div className="section-title">
        <h2 lang="en">{t.lab}</h2>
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
                onClick={() => select(i)}
                onKeyDown={(e) => {
                  const key = [
                    "ArrowRight",
                    "ArrowLeft",
                    "Home",
                    "End",
                  ].indexOf(e.key);
                  if (key === -1) return;
                  e.preventDefault();
                  const next = [(i + 1) % 3, (i + 2) % 3, 0, 2][key];
                  select(next);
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
          <Demo />
        </motion.div>
      </div>
    </motion.section>
  );
}
