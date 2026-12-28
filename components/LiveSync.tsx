"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeftRight, ArrowUpRight, RefreshCw } from "lucide-react";
import { usePortfolio } from "./LanguageProvider";
import { demoLink } from "./portfolioLinks";

type Snapshot = {
  count: number;
  active: boolean;
  revision: number;
  source: string;
};
const initial: Snapshot = { active: true, count: 0, revision: 0, source: "" };
const channelName = "ek-craft-session-v2";

export default function LiveSync() {
  const { t } = usePortfolio();
  const text = t.session;
  const [panes, setPanes] = useState([initial, initial]);
  const [owner, setOwner] = useState<number | null>(null);
  const [fallback, setFallback] = useState(false);
  const latest = useRef([initial, initial]);
  const channels = useRef<BroadcastChannel[]>([]);
  const source = useRef("");
  const lifetime = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    lifetime.current = controller;
    source.current = Math.random().toString(36).slice(2);
    try {
      if (!navigator.locks) throw new Error("Web Locks unavailable");
      for (const i of [0, 1]) {
        const wire = new BroadcastChannel(channelName);
        channels.current.push(wire);
        wire.onmessage = ({ data }: MessageEvent<Snapshot | "hello">) => {
          const current = latest.current[i];
          if (data === "hello") {
            wire.postMessage(current);
            return;
          }
          if (
            data.revision > current.revision ||
            (data.revision === current.revision && data.source > current.source)
          ) {
            latest.current[i] = data;
            setPanes([...latest.current]);
          }
        };
        wire.postMessage("hello");
      }
    } catch {
      channels.current.forEach((w) => w.close());
      channels.current = [];
      if (!controller.signal.aborted)
        queueMicrotask(() => {
          if (!controller.signal.aborted) setFallback(true);
        });
    }
    return () => {
      controller.abort();
      channels.current.forEach((w) => w.close());
      channels.current = [];
    };
  }, []);

  function publish(i: number, active: boolean, count: number) {
    const next = {
      active,
      count,
      revision: Math.max(...latest.current.map((p) => p.revision)) + 1,
      source: source.current + i,
    };
    latest.current[i] = next;
    if (channels.current[i]) channels.current[i].postMessage(next);
    else latest.current[1 - i] = next;
    setPanes([...latest.current]);
  }
  async function refresh() {
    const signal = lifetime.current?.signal;
    if (!signal || signal.aborted) return;
    const snapshots = [...latest.current];
    async function renew(i: number) {
      if (signal?.aborted) return;
      setOwner(i);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      // Never resurrect a session after a sign-out during the simulated request.
      if (
        !signal?.aborted &&
        snapshots.every((s, j) => s === latest.current[j] && s.active)
      ) {
        publish(i, true, snapshots[i].count + 1);
      }
    }
    try {
      if (fallback) await renew(0);
      else
        await Promise.all(
          [0, 1].map((i) =>
            navigator.locks.request(
              channelName,
              { ifAvailable: true },
              async (lock) => {
                if (lock) await renew(i);
              },
            ),
          ),
        );
    } catch {
      if (!signal.aborted) {
        channels.current.forEach((w) => w.close());
        channels.current = [];
        setFallback(true);
      }
    } finally {
      if (!signal.aborted) setOwner(null);
    }
  }
  return (
    <div className="sync">
      <div className="windows">
        {panes.map((pane, i) => {
          const title = t.tab + " " + (i ? "B" : "A");
          return (
            <div key={i} className="mini" role="group" aria-label={title}>
              <div className="chrome">
                <i />
                <i />
                <i />
                <span>{title}</span>
              </div>
              <div className="session-state" role="status">
                <strong>
                  {!pane.active
                    ? text.out
                    : owner !== null
                      ? owner === i
                        ? text.loading
                        : text.waiting
                      : text.active}
                </strong>
                <p>
                  {text.count} · {pane.count}
                </p>
              </div>
              <button
                className="btn"
                onClick={() => publish(i, !pane.active, 0)}
              >
                {pane.active ? text.logout : text.login}
              </button>
            </div>
          );
        })}
        <ArrowLeftRight />
      </div>
      <div className="session-tools">
        <button
          className="btn primary"
          disabled={
            owner !== null ||
            panes.some((p) => !p.active) ||
            panes[0].revision !== panes[1].revision
          }
          onClick={refresh}
        >
          <RefreshCw />
          {text.refresh}
        </button>
        {!fallback && (
          <a
            href={demoLink(2)}
            className="btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.newTab}
            <ArrowUpRight />
          </a>
        )}
      </div>
      <p role="status">
        {fallback
          ? text.unavailable
          : panes[0].count > 0 && panes[0].count === panes[1].count
            ? text.shared
            : text.note}
      </p>
    </div>
  );
}
