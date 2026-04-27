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

type Drop = {
  id: number;
  left: number;
  delay: number;
  duration: number;
  height: number;
  opacity: number;
};

type Flake = {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  opacity: number;
};

type Cloud = {
  id: number;
  top: number;
  delay: number;
  duration: number;
  scale: number;
  opacity: number;
};

const BASE_BG: Record<WeatherType, string> = {
  clear: "oklch(0.11 0.04 250)",
  "partly-cloudy": "oklch(0.10 0.03 240)",
  cloudy: "oklch(0.09 0.01 240)",
  rainy: "oklch(0.08 0.03 230)",
  stormy: "oklch(0.06 0.02 240)",
  snowy: "oklch(0.10 0.015 225)",
  foggy: "oklch(0.09 0.01 240)",
};

function codeToType(code: number): WeatherType {
  if (code === 0) return "clear";
  if (code <= 2) return "partly-cloudy";
  if (code === 3) return "cloudy";
  if (code <= 48) return "foggy";
  if (code >= 71 && code <= 77) return "snowy";
  if (code >= 95) return "stormy";
  return "rainy";
}

export default function WeatherBackground() {
  const [type, setType] = useState<WeatherType | null>(null);
  const [visible, setVisible] = useState(false);
  const [drops, setDrops] = useState<Drop[]>([]);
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
          const count = t === "stormy" ? 42 : 28;
          setDrops(
            Array.from({ length: count }, (_, i) => ({
              id: i,
              left: Math.random() * 120 - 10,
              delay: Math.random() * 2,
              duration: 0.4 + Math.random() * 0.35,
              height: 55 + Math.random() * 65,
              opacity: 0.18 + Math.random() * 0.32,
            }))
          );
        }

        if (t === "snowy") {
          setFlakes(
            Array.from({ length: 32 }, (_, i) => ({
              id: i,
              left: Math.random() * 110 - 5,
              delay: Math.random() * 6,
              duration: 6 + Math.random() * 6,
              size: 2.5 + Math.random() * 4,
              opacity: 0.4 + Math.random() * 0.45,
            }))
          );
        }

        if (t === "cloudy" || t === "partly-cloudy" || t === "foggy") {
          const count = t === "cloudy" ? 5 : t === "foggy" ? 4 : 3;
          setClouds(
            Array.from({ length: count }, (_, i) => ({
              id: i,
              top: 3 + Math.random() * 38,
              delay: -(Math.random() * 80),
              duration: 70 + Math.random() * 70,
              scale: 0.7 + Math.random() * 1.4,
              opacity:
                t === "foggy"
                  ? 0.05 + Math.random() * 0.06
                  : 0.04 + Math.random() * 0.055,
            }))
          );
        }

        setTimeout(() => setVisible(true), 50);
      })
      .catch(() => {});
  }, []);

  if (!type) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
        overflow: "hidden",
        pointerEvents: "none",
        background: BASE_BG[type],
        opacity: visible ? 1 : 0,
        transition: "opacity 1.4s ease",
      }}
    >
      {/* Sun glow + rays */}
      {(type === "clear" || type === "partly-cloudy") && (
        <>
          <div
            className="wx-sun-glow"
            style={{
              position: "absolute",
              top: "-25%",
              left: "50%",
              transform: "translateX(-50%)",
              width: "80vw",
              height: "80vw",
              maxWidth: 700,
              maxHeight: 700,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, oklch(0.78 0.16 75 / 0.22) 0%, oklch(0.68 0.13 60 / 0.10) 45%, transparent 70%)",
            }}
          />
          <div
            className="wx-sun-rays"
            style={{
              position: "absolute",
              top: "-30%",
              left: "50%",
              transform: "translateX(-50%)",
              width: "90vw",
              height: "90vw",
              maxWidth: 800,
              maxHeight: 800,
              background:
                "conic-gradient(from 0deg, transparent 0deg, oklch(0.78 0.16 75 / 0.035) 12deg, transparent 24deg, transparent 36deg, oklch(0.78 0.16 75 / 0.035) 48deg, transparent 60deg, transparent 72deg, oklch(0.78 0.16 75 / 0.035) 84deg, transparent 96deg, transparent 108deg, oklch(0.78 0.16 75 / 0.035) 120deg, transparent 132deg, transparent 144deg, oklch(0.78 0.16 75 / 0.035) 156deg, transparent 168deg, transparent 180deg, oklch(0.78 0.16 75 / 0.035) 192deg, transparent 204deg, transparent 216deg, oklch(0.78 0.16 75 / 0.035) 228deg, transparent 240deg, transparent 252deg, oklch(0.78 0.16 75 / 0.035) 264deg, transparent 276deg, transparent 288deg, oklch(0.78 0.16 75 / 0.035) 300deg, transparent 312deg, transparent 324deg, oklch(0.78 0.16 75 / 0.035) 336deg, transparent 348deg)",
              borderRadius: "50%",
            }}
          />
        </>
      )}

      {/* Rain */}
      {(type === "rainy" || type === "stormy") &&
        drops.map((d) => (
          <div
            key={d.id}
            className="wx-raindrop"
            style={{
              position: "absolute",
              top: -d.height - 20,
              left: `${d.left}%`,
              width: 1.5,
              height: d.height,
              background: `linear-gradient(to bottom, transparent, oklch(0.72 0.07 220 / ${d.opacity}))`,
              animationDelay: `${d.delay}s`,
              animationDuration: `${d.duration}s`,
            }}
          />
        ))}

      {/* Lightning overlay */}
      {type === "stormy" && (
        <div
          className="wx-lightning"
          style={{
            position: "absolute",
            inset: 0,
            background: "oklch(0.95 0.01 240 / 0.10)",
          }}
        />
      )}

      {/* Snow */}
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
              background: `oklch(0.96 0 0 / ${f.opacity})`,
              animationDelay: `${f.delay}s`,
              animationDuration: `${f.duration}s`,
            }}
          />
        ))}

      {/* Clouds / fog */}
      {(type === "cloudy" || type === "partly-cloudy" || type === "foggy") &&
        clouds.map((c) => (
          <div
            key={c.id}
            className="wx-cloud"
            style={{
              position: "absolute",
              top: `${c.top}%`,
              left: -400 * c.scale,
              width: 400 * c.scale,
              height: 130 * c.scale,
              borderRadius: "50%",
              background: `oklch(0.92 0 0 / ${c.opacity})`,
              filter: `blur(${35 * c.scale}px)`,
              animationDelay: `${c.delay}s`,
              animationDuration: `${c.duration}s`,
            }}
          />
        ))}
    </div>
  );
}
