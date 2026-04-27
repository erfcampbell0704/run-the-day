"use client";

export default function Greeting() {
  const now = new Date();
  const hour = now.getHours();
  const salutation =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const date = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="flex flex-col gap-2">
      <h1 className="font-heading text-5xl font-semibold tracking-tight leading-none time-accent">
        {salutation}, Eli.
      </h1>
      <p className="text-muted-foreground text-sm tracking-wide uppercase">
        {date}
      </p>
    </div>
  );
}
