"use client";

export default function Greeting() {
  const hour = new Date().getHours();
  const salutation =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
      {salutation}, Eli.
    </h1>
  );
}
