"use client";

import { useEffect, useState } from "react";

function dayOfYear(d: Date): number {
  const start = new Date(d.getFullYear(), 0, 0);
  return Math.floor((d.getTime() - start.getTime()) / 86_400_000);
}

function daysInYear(year: number): number {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? 366 : 365;
}

export default function Greeting() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const d = now ?? new Date();
  const hour = d.getHours();
  const salutation =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const dateLabel = d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const time = d.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const day = dayOfYear(d);
  const total = daysInYear(d.getFullYear());
  const pct = Math.round((day / total) * 100);

  return (
    <div className="flex flex-col gap-3">
      {/* Live clock */}
      <p
        className="font-heading text-7xl font-semibold tabular-nums tracking-tight leading-none time-accent"
        suppressHydrationWarning
      >
        {now ? time : ""}
      </p>

      {/* Greeting line */}
      <h1 className="font-heading text-2xl font-medium tracking-tight text-foreground/90">
        {salutation}, Eli.
      </h1>

      {/* Date + day-of-year */}
      <div className="flex flex-col gap-2">
        <p className="text-muted-foreground text-sm">
          {dateLabel} · Day {day} of {total}
        </p>

        {/* Year progress bar */}
        <div className="flex items-center gap-2">
          <div className="flex-1 h-1 rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full time-accent-bg"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="text-xs text-muted-foreground tabular-nums">{pct}%</span>
        </div>
      </div>
    </div>
  );
}
