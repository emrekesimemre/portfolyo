"use client";
import { useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { motion } from "framer-motion";
import { cities } from "@/data/portfolio";
import { usePortfolio } from "./LanguageProvider";

type City = (typeof cities)[number];
const rad = (degrees: number) => (degrees * Math.PI) / 180;
function distance(a: City, b: City) {
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) *
      Math.cos(rad(b.lat)) *
      Math.sin(rad(b.lon - a.lon) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}
function total(stops: City[]) {
  return stops
    .slice(1)
    .reduce((sum, city, i) => sum + distance(stops[i], city), 0);
}
function nearestNeighbor([first, ...remaining]: City[]) {
  const ordered = [first];
  while (remaining.length) {
    const here = ordered[ordered.length - 1];
    const nearest = remaining.reduce((a, b) =>
      distance(here, a) <= distance(here, b) ? a : b,
    );
    ordered.push(nearest);
    remaining.splice(remaining.indexOf(nearest), 1);
  }
  return ordered;
}

function project(city: City) {
  return { x: 56 + (city.lon - 27.88) * 66, y: 32 + (41.02 - city.lat) * 76 };
}
function points(stops: City[]) {
  return stops.map((city) => Object.values(project(city)).join(",")).join(" ");
}

export default function RouteEngine() {
  const { lang, t } = usePortfolio();
  const [order, setOrder] = useState(cities);
  const [off, setOff] = useState<City[]>([]);
  const [result, setResult] = useState<City[] | null>(null);
  const stops = order.filter((c) => !off.includes(c));
  function move(i: number, delta: number) {
    const next = order.slice();
    next.splice(i + delta, 0, ...next.splice(i, 1));
    setOrder(next);
    setResult(null);
  }
  const km = (value: number) =>
    value.toLocaleString(lang, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + " km";
  const route = result ?? stops;
  return (
    <div className="lab-layout routing">
      <div className="route-visual">
        <svg
          role="img"
          aria-label={route.map((c) => c.name).join(" → ") || t.minimum}
          viewBox="0 0 420 320"
        >
          <polyline
            fill="none"
            stroke="var(--muted)"
            strokeWidth="2"
            strokeDasharray="5 5"
            points={points(stops)}
          />
          {result?.slice(1).map((city, i) => {
            const from = project(result[i]),
              to = project(city);
            return (
              <motion.line
                key={city.name}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="var(--accent)"
                strokeWidth="3"
                strokeLinecap="round"
                style={{
                  originX: from.x < to.x ? 0 : 1,
                  originY: from.y < to.y ? 0 : 1,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1, duration: 0.22 }}
              />
            );
          })}
          {route.map((city, i) => {
            const { x, y } = project(city);
            return (
              <motion.g
                key={city.name + "-" + i}
                initial={{ opacity: 0.4, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <circle cx={x} cy={y} r="14" fill="var(--action)" />
                <text
                  x={x}
                  y={y + 5}
                  textAnchor="middle"
                  fill="white"
                  fontSize="15"
                >
                  {i + 1}
                </text>
                <text
                  x={x + (city.lon > 29 && city.lon < 30 ? 23 : 0)}
                  y={y + (city.lat > 41 ? -19 : 34)}
                  fill="currentColor"
                  fontSize="16"
                  textAnchor="middle"
                >
                  {city.name}
                </text>
              </motion.g>
            );
          })}
        </svg>
        <div className="distances" aria-live="polite">
          <span>
            {t.original}
            <b>{km(total(stops))}</b>
          </span>
          <span>
            {t.result}
            <b>{result ? km(total(result)) : "—"}</b>
          </span>
          <span>
            {t.diff}
            <b>{result ? km(total(result) - total(stops)) : "—"}</b>
          </span>
        </div>
        {result && (
          <p className="sr-only">{result.map((c) => c.name).join(" → ")}</p>
        )}
      </div>
      <div className="itinerary">
        <p>{t.route}</p>
        {order.map((city, i) => (
          <div key={city.name}>
            <label>
              <input
                type="checkbox"
                checked={!off.includes(city)}
                onChange={() => {
                  setOff(
                    off.includes(city)
                      ? off.filter((c) => city !== c)
                      : [...off, city],
                  );
                  setResult(null);
                }}
              />
              {city.name}
            </label>
            <button
              className="icon"
              disabled={!i}
              onClick={() => move(i, -1)}
              aria-label={city.name + " · " + t.up}
            >
              <ArrowUp />
            </button>
            <button
              className="icon"
              disabled={i === order.length - 1}
              onClick={() => move(i, 1)}
              aria-label={city.name + " · " + t.down}
            >
              <ArrowDown />
            </button>
          </div>
        ))}
        <button
          className="btn primary"
          disabled={stops.length < 2}
          onClick={() => setResult(nearestNeighbor(stops))}
        >
          {stops.length < 2 ? t.minimum : t.calculate}
        </button>
      </div>
    </div>
  );
}
