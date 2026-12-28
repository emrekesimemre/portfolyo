"use client";

import { useEffect, useRef, useState } from "react";
import {
  Clock3,
  CreditCard,
  RotateCcw,
  ShieldCheck,
  ShieldOff,
} from "lucide-react";
import { usePortfolio } from "./LanguageProvider";

const amount = 490;
const latency = 1200;
const lockTTL = 5000;
type Result = "created" | "blocked" | "cached";
type Entry = { id: number; result: Result | "pending" };
const initial = {
  requests: 0,
  created: 0,
  blocked: 0,
  cached: 0,
  entries: [] as Entry[],
};

export default function IdempotencyDemo() {
  const {
    t: { payment: text },
    lang,
  } = usePortfolio();
  const [protectedMode, setProtectedMode] = useState(true);
  const [key, setKey] = useState(1);
  const [stats, setStats] = useState(initial);
  const transaction = useRef({ lockUntil: 0, cached: false });
  const sequence = useRef(0);
  const timers = useRef(new Set<number>());

  useEffect(() => {
    const active = timers.current;
    return () => active.forEach((timer) => window.clearTimeout(timer));
  }, []);

  function reset(protect: boolean) {
    for (const timer of timers.current) window.clearTimeout(timer);
    timers.current.clear();
    transaction.current = { lockUntil: 0, cached: false };
    setKey((k) => k + 1);
    setProtectedMode(protect);
    sequence.current = 0;
    setStats(initial);
  }

  function send() {
    // Reserve the key synchronously, even for several clicks in the same render.
    const record = transaction.current;
    const now = performance.now();
    let result: Result = "created";
    if (protectedMode) {
      if (record.cached) result = "cached";
      else if (record.lockUntil > now) result = "blocked";
      else record.lockUntil = now + lockTTL;
    }
    const id = ++sequence.current;
    setStats((prev) => {
      const entry: Entry = { id, result: "pending" };
      return {
        ...prev,
        requests: entry.id,
        entries: [entry, ...prev.entries].slice(0, 6),
      };
    });

    const timer = window.setTimeout(() => {
      timers.current.delete(timer);
      if (protectedMode && result === "created") {
        if (record.cached) result = "cached";
        record.cached = true;
        record.lockUntil = 0;
      }
      setStats((prev) => ({
        ...prev,
        [result]: prev[result] + 1,
        entries: prev.entries.map((row) =>
          row.id === id ? { ...row, result } : row,
        ),
      }));
    }, latency);
    timers.current.add(timer);
  }

  const settled = stats.created + stats.blocked + stats.cached;
  const protectedTotal = settled ? amount : 0;
  const shortKey = "pay-" + String(key).padStart(4, "0");
  const mode = text.modes[Number(protectedMode)];
  const labels = {
    pending: text.pending,
    created: "201 Created",
    blocked: text.lock,
    cached: "200 Cached",
  };
  const money = (n: number) => n.toLocaleString(lang) + " TL";
  const Icon = protectedMode ? ShieldCheck : ShieldOff;
  return (
    <div className="payment-demo" data-protected={protectedMode}>
      <div className="payment-controls">
        <div className="payment-mode" role="group" aria-label={text.mode}>
          {text.modes.map((label, i) => (
            <button
              key={i}
              aria-pressed={Boolean(i) === protectedMode}
              onClick={() => {
                if (Boolean(i) !== protectedMode) reset(Boolean(i));
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="payment-key">
          <code>Idempotency-Key</code>
          <code>{shortKey}</code>
        </div>
        <button className="btn primary" onClick={send}>
          <CreditCard />
          {text.confirm} · {money(amount)}
        </button>
        <div className="payment-tools">
          <button
            onClick={() => {
              for (let i = 0; i < 3; i++) send();
            }}
          >
            {text.repeat}
          </button>
          <button onClick={() => reset(protectedMode)}>
            <RotateCcw />
            {text.reset}
          </button>
        </div>
        <div
          className="payment-total"
          role="status"
          aria-atomic="true"
          data-active={stats.created > 0}
        >
          <div>
            <Icon />
            {text.total}
            <strong>{money(stats.created * amount)}</strong>
          </div>
          <p>
            {stats.requests} {text.requests[stats.requests === 1 ? 0 : 1]} →{" "}
            {stats.created} {text.charges[stats.created === 1 ? 0 : 1]}
            {stats.blocked > 0 && ` · ${stats.blocked} ${text.blocked}`}
            {stats.cached > 0 && ` · ${stats.cached} ${text.cached}`}
          </p>
        </div>
      </div>
      <div className="request-panel">
        <div className="request-title">
          <h3>{text.log}</h3>
          <span>
            <Clock3 />
            {text.delay}
          </span>
        </div>
        {stats.entries.length === 0 && <p>{text.empty}</p>}
        <ol aria-label={text.log}>
          {stats.entries.map((entry) => (
            <li key={entry.id}>
              <code>
                #{entry.id} · {shortKey}
              </code>
              <span>{mode}</span>
              <b data-result={entry.result}>{labels[entry.result]}</b>
            </li>
          ))}
        </ol>
        <small>{text.note}</small>
      </div>
      <div className="payment-compare">
        <h3>{text.compare}</h3>
        <dl>
          <div>
            <dt>{text.modes[0]}</dt>
            <dd>{money(settled * amount)}</dd>
          </div>
          <div>
            <dt>{text.modes[1]}</dt>
            <dd>{money(protectedTotal)}</dd>
          </div>
          <div>
            <dt>{text.difference}</dt>
            <dd>{money(settled * amount - protectedTotal)}</dd>
          </div>
        </dl>
        <details>
          <summary>{text.how}</summary>
          <p>{text.explanation}</p>
        </details>
      </div>
    </div>
  );
}
