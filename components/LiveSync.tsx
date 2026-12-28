"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeftRight,
  ArrowUpRight,
  Minus,
  Plus,
  RotateCcw,
} from "lucide-react";
import { motion } from "framer-motion";
import { usePortfolio } from "./LanguageProvider";

type Snapshot = { count: number; revision: number; source: string };
type Message = Snapshot | "hello";
const initial: Snapshot = { count: 0, revision: 0, source: "" };

export default function LiveSync() {
  const { t } = usePortfolio();
  const [counter, setCounter] = useState(initial);
  const latest = useRef(initial);
  const channel = useRef<BroadcastChannel | null>(null);
  const [fallback, setFallback] = useState(false);
  const source = useRef("");
  useEffect(() => {
    try {
      source.current = Math.random().toString(36).slice(2);
      const wire = new BroadcastChannel("ek-craft-lab-v1");
      channel.current = wire;
      wire.onmessage = ({ data }: MessageEvent<Message>) => {
        const current = latest.current;
        if (data === "hello") {
          wire.postMessage(current);
          return;
        }
        // Break ties deterministically if two tabs write at the same revision.
        if (
          data.revision > current.revision ||
          (data.revision === current.revision && data.source > current.source)
        ) {
          latest.current = data;
          setCounter(data);
        }
      };
      wire.postMessage("hello");
      return () => {
        wire.close();
        channel.current = null;
      };
    } catch {
      const frame = requestAnimationFrame(() => setFallback(true));
      return () => cancelAnimationFrame(frame);
    }
  }, []);
  function change(delta: number) {
    const current = latest.current;
    const next = {
      revision: current.revision + 1,
      source: source.current,
      count: delta ? current.count + delta : 0,
    };
    latest.current = next;
    setCounter(next);
    channel.current?.postMessage(next);
  }
  return (
    <div className="sync">
      <p>{t.sync}</p>
      <div className="windows">
        {["A", "B"].map((letter) => (
          <div
            className="mini"
            key={letter}
            role="group"
            aria-label={t.tab + " " + letter}
          >
            <div className="chrome">
              <i />
              <i />
              <i />
              <span>
                {t.tab} {letter}
              </span>
            </div>
            <motion.div
              key={counter.revision}
              aria-live={letter === "A" ? "polite" : "off"}
              initial={{ scale: 0.87, opacity: 0.6 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              {counter.count}
            </motion.div>
            <button
              className="icon"
              aria-label={t.subtract}
              onClick={() => change(-1)}
            >
              <Minus />
            </button>
            <button
              className="icon"
              aria-label={t.reset}
              onClick={() => change(0)}
            >
              <RotateCcw />
            </button>
            <button
              className="icon"
              aria-label={t.add}
              onClick={() => change(1)}
            >
              <Plus />
            </button>
          </div>
        ))}
        <ArrowLeftRight />
      </div>
      {fallback ? (
        <p role="status">{t.unsupported}</p>
      ) : (
        <a
          href="?demo=sync#lab"
          className="btn primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.newTab}
          <ArrowUpRight />
        </a>
      )}
    </div>
  );
}
