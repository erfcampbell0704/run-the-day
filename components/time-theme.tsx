"use client";

import { useEffect } from "react";

export default function TimeTheme() {
  useEffect(() => {
    const hour = new Date().getHours();
    const time =
      hour < 12 ? "morning" : hour < 17 ? "afternoon" : "evening";
    document.body.setAttribute("data-time", time);
  }, []);
  return null;
}
