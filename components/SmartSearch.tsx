"use client";
import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { technologies } from "@/data/portfolio";
import { usePortfolio } from "./LanguageProvider";

const tools = technologies.flatMap((group) => [...group.focus, ...group.tools]);
type RequestRow = {
  id: number;
  term: string;
  ms: number;
  status: "waiting" | "aborted" | "done" | "late";
};

export default function SmartSearch() {
  const {
    t: { smart: text },
  } = usePortfolio();
  const [query, setQuery] = useState("");
  const [cancel, setCancel] = useState(false);
  const [rows, setRows] = useState<RequestRow[]>([]);
  const [answer, setAnswer] = useState<RequestRow | null>(null);
  const sequence = useRef(0);
  const active = useRef(new Set<AbortController>());
  const debounce = useRef<number>(0);
  const script = useRef<number[]>([]);

  useEffect(() => {
    const requests = active.current;
    const steps = script.current;
    return () => {
      clearTimeout(debounce.current);
      steps.forEach(clearTimeout);
      requests.forEach((controller) => controller.abort());
    };
  }, []);

  function search(value: string, protect: boolean) {
    setQuery(value);
    const term = value.trim();
    const id = ++sequence.current;
    clearTimeout(debounce.current);
    if (protect || !term)
      active.current.forEach((controller) => controller.abort());
    if (!term) {
      setAnswer(null);
      return;
    }
    debounce.current = window.setTimeout(() => {
      const ms = term.length <= 2 ? 1550 : term.length === 3 ? 950 : 260;
      const controller = new AbortController();
      active.current.add(controller);
      const row: RequestRow = { id, term, ms, status: "waiting" };
      setRows((prev) => [row, ...prev].slice(0, 5));
      function finish(status: RequestRow["status"]) {
        active.current.delete(controller);
        const result = { ...row, status };
        setRows((prev) => prev.map((item) => (item.id === id ? result : item)));
        if (status !== "aborted") setAnswer(result);
      }
      const timer = window.setTimeout(
        () => finish(sequence.current === id ? "done" : "late"),
        ms,
      );
      controller.signal.addEventListener(
        "abort",
        () => {
          clearTimeout(timer);
          finish("aborted");
        },
        { once: true },
      );
    }, 150);
  }
  function stopScript() {
    script.current.forEach(clearTimeout);
    script.current.length = 0;
  }
  function run() {
    stopScript();
    active.current.forEach((c) => c.abort());
    setAnswer(null);
    setRows([]);
    search("Re", cancel);
    script.current.push(
      window.setTimeout(() => search("Rea", cancel), 260),
      window.setTimeout(() => search("React", cancel), 520),
    );
  }
  const matches = answer
    ? tools.filter((name) =>
        name.toLowerCase().includes(answer.term.toLowerCase()),
      )
    : [];
  return (
    <div className="payment-demo search-demo">
      <div className="payment-controls">
        <label htmlFor="lab-query">{text.title}</label>
        <input
          id="lab-query"
          type="search"
          maxLength={32}
          value={query}
          placeholder={text.placeholder}
          onChange={(e) => {
            stopScript();
            search(e.target.value, cancel);
          }}
        />
        <label>
          <input
            type="checkbox"
            checked={cancel}
            onChange={(e) => {
              stopScript();
              setCancel(e.target.checked);
              setAnswer(null);
              search(query, e.target.checked);
            }}
          />{" "}
          {text.cancel}
        </label>
        <button className="btn primary" onClick={run}>
          <Play />
          {text.run}
        </button>
        <div role="status">
          {answer ? (
            <>
              <strong>
                {text.results} · {answer.term}
              </strong>
              <p>{matches.join(" · ") || text.none}</p>
              {answer.status === "late" && (
                <p data-result="late">{text.stale}</p>
              )}
            </>
          ) : query.trim() ? (
            text.waiting
          ) : (
            text.idle
          )}
        </div>
      </div>
      <div className="request-panel">
        <h3>{text.log}</h3>
        {!rows.length && <p>{text.empty}</p>}
        <ol>
          {rows.map((row) => (
            <li key={row.id}>
              <code>{row.term}</code>
              <span>{row.status !== "aborted" && row.ms + " ms"}</span>
              <b data-result={row.status}>{text[row.status]}</b>
            </li>
          ))}
        </ol>
        <small>{text.note}</small>
      </div>
    </div>
  );
}
