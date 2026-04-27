"use client";

import { useEffect, useState } from "react";

type WeatherType =
  | "clear"
  | "partly-cloudy"
  | "cloudy"
  | "rainy"
  | "stormy"
  | "snowy"
  | "foggy";

type Drop  = { id: number; left: number; delay: number; duration: number; height: number; opacity: number };
type Flake = { id: number; left: number; delay: number; duration: number; size: number;   opacity: number };
type Cloud = { id: number; top: number;  delay: number; duration: number; scale: number;  opacity: number };

const BASE_BG: Record<WeatherType, string> = {
  clear:           "oklch(0.18 0.07 255)",
  "partly-cloudy": "oklch(0.16 0.05 245)",
  cloudy:          "oklch(0.13 0.02 240)",
  rainy:           "oklch(0.13 0.05 228)",
  stormy:          "oklch(0.10 0.03 240)",
  snowy:           "oklch(0.15 0.02 220)",
  foggy:           "oklch(0.12 0.015 240)",
};

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E")`;

function codeToType(code: number): WeatherType {
  if (code === 0) return "clear";
  if (code <= 2)  return "partly-cloudy";
  if (code === 3) return "cloudy";
  if (code <= 48) return "foggy";
  if (code >= 71 && code <= 77) return "snowy";
  if (code >= 95) return "stormy";
  return "rainy";
}

export default function WeatherBackground() {
  const [type, setType]                   = useState<WeatherType | null>(null);
  const [elementsReady, setElementsReady] = useState(false);
  const [drops,  setDrops]  = useState<Drop[]>([]);
  const [flakes, setFlakes] = useState<Flake[]>([]);
  const [clouds, setClouds] = useState<Cloud[]>([]);

  useEffect(() => {
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=27.95&longitude=-82.46&current=weather_code&timezone=America%2FNew_York"
    )
      .then((r) => r.json())
      .then((data) => {
        const t = codeToType(data.current.weather_code);
        setType(t);

        if (t === "rainy" || t === "stormy") {
          const count = t === "stormy" ? 55 : 38;
          setDrops(Array.from({ length: count }, (_, i) => ({
            id: i,
            left:     Math.random() * 120 - 10,
            delay:    Math.random() * 2,
            duration: 0.38 + Math.random() * 0.28,
            height:   65 + Math.random() * 70,
            opacity:  0.45 + Math.random() * 0.35,
          })));
        }

        if (t === "snowy") {
          setFlakes(Array.from({ length: 36 }, (_, i) => ({
            id: i,
            left:     Math.random() * 110 - 5,
            delay:    Math.random() * 6,
            duration: 6 + Math.random() * 6,
            size:     3 + Math.random() * 5,
            opacity:  0.55 + Math.random() * 0.35,
          })));
        }

        if (t === "cloudy" || t === "partly-cloudy" || t === "foggy") {
          const count = t === "cloudy" ? 5 : t === "foggy" ? 4 : 3;
          setClouds(Array.from({ length: count }, (_, i) => ({
            id: i,
            top:      3  + Math.random() * 38,
            delay:    -(Math.random() * 80),
            duration: 60 + Math.random() * 60,
            scale:    0.8 + Math.random() * 1.5,
            opacity:  t === "foggy"
              ? 0.10 + Math.random() * 0.10
              : 0.12 + Math.random() * 0.12,
          })));
        }

        setTimeout(() => setElementsReady(true), 80);
      })
      .catch(() => {});
  }, []);

  const bgColor = type ? BASE_BG[type] : "oklch(0.13 0.04 245)";

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
        overflow: "hidden",
        pointerEvents: "none",
        background: bgColor,
        transition: "background 1.6s ease",
      }}
    >
      {/* Grain texture — always visible */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: GRAIN,
          backgroundRepeat: "repeat",
          opacity: 0.055,
          mixBlendMode: "screen",
        }}
      />

      {/* Weather elements — fade in after fetch */}
      <div style={{ opacity: elementsReady ? 1 : 0, transition: "opacity 1.8s ease" }}>
        {/* ── Sun glow + rays ── */}
        {(type === "clear" || type === "partly-cloudy") && (
          <>
            <div
              className="wx-sun-glow"
              style={{
                position: "absolute",
                top: "-20%",
                left: "50%",
                transform: "translateX(-50%)",
                width: "100vw",
                height: "100vw",
                maxWidth: 900,
                maxHeight: 900,
                borderRadius: "50%",
                background: type === "clear"
                  ? "radial-gradient(circle, oklch(0.82 0.18 75 / 0.42) 0%, oklch(0.70 0.14 60 / 0.18) 45%, transparent 70%)"
                  : "radial-gradient(circle, oklch(0.78 0.15 75 / 0.28) 0%, oklch(0.68 0.12 60 / 0.10) 45%, transparent 70%)",
              }}
            />
            <div
              className="wx-sun-rays"
              style={{
                position: "absolute",
                top: "-28%",
                left: "50%",
                transform: "translateX(-50%)",
                width: "110vw",
                height: "110vw",
                maxWidth: 1000,
                maxHeight: 1000,
                background:
                  "conic-gradient(from 0deg, transparent 0deg, oklch(0.82 0.18 75 / 0.08) 10deg, transparent 20deg, transparent 30deg, oklch(0.82 0.18 75 / 0.08) 40deg, transparent 50deg, transparent 60deg, oklch(0.82 0.18 75 / 0.08) 70deg, transparent 80deg, transparent 90deg, oklch(0.82 0.18 75 / 0.08) 100deg, transparent 110deg, transparent 120deg, oklch(0.82 0.18 75 / 0.08) 130deg, transparent 140deg, transparent 150deg, oklch(0.82 0.18 75 / 0.08) 160deg, transparent 170deg, transparent 180deg, oklch(0.82 0.18 75 / 0.08) 190deg, transparent 200deg, transparent 210deg, oklch(0.82 0.18 75 / 0.08) 220deg, transparent 230deg, transparent 240deg, oklch(0.82 0.18 75 / 0.08) 250deg, transparent 260deg, transparent 270deg, oklch(0.82 0.18 75 / 0.08) 280deg, transparent 290deg, transparent 300deg, oklch(0.82 0.18 75 / 0.08) 310deg, transparent 320deg, transparent 330deg, oklch(0.82 0.18 75 / 0.08) 340deg, transparent 350deg)",
                borderRadius: "50%",
              }}
            />
          </>
        )}

        {/* ── Rain ── */}
        {(type === "rainy" || type === "stormy") &&
          drops.map((d) => (
            <div
              key={d.id}
              className="wx-raindrop"
              style={{
                position: "absolute",
                top: -d.height - 20,
                left: `${d.left}%`,
                width: 2,
                height: d.height,
                borderRadius: 1,
                background: `linear-gradient(to bottom, transparent, oklch(0.74 0.08 222 / ${d.opacity}))`,
                animationDelay: `${d.delay}s`,
                animationDuration: `${d.duration}s`,
              }}
            />
          ))}

        {/* ── Lightning ── */}
        {type === "stormy" && (
          <div
            className="wx-lightning"
            style={{ position: "absolute", inset: 0, background: "oklch(0.96 0.01 240 / 0.14)" }}
          />
        )}

        {/* ── Snow ── */}
        {type === "snowy" &&
          flakes.map((f) => (
            <div
              key={f.id}
              className="wx-snowflake"
              style={{
                position: "absolute",
                top: -f.size * 2,
                left: `${f.left}%`,
                width: f.size,
                height: f.size,
                borderRadius: "50%",
                background: `oklch(0.97 0 0 / ${f.opacity})`,
                animationDelay: `${f.delay}s`,
                animationDuration: `${f.duration}s`,
              }}
            />
          ))}

        {/* ── Clouds / fog ── */}
        {(type === "cloudy" || type === "partly-cloudy" || type === "foggy") &&
          clouds.map((c) => (
            <div
              key={c.id}
              className="wx-cloud"
              style={{
                position: "absolute",
                top: `${c.top}%`,
                left: -500 * c.scale,
                width: 500 * c.scale,
                height: 140 * c.scale,
                borderRadius: "50%",
                background: `oklch(0.93 0 0 / ${c.opacity})`,
                filter: `blur(${40 * c.scale}px)`,
                animationDelay: `${c.delay}s`,
                animationDuration: `${c.duration}s`,
              }}
            />
          ))}
      </div>
    </div>
  );
}
