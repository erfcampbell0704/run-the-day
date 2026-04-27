import Greeting from "@/components/greeting";

export default function Home() {
  return (
    <main className="max-w-160 mx-auto px-4 py-10 w-full flex flex-col gap-8">
      <section aria-label="Greeting">
        <Greeting />
      </section>

      {/* Weather */}
      <section aria-label="Weather" />

      {/* Hacker News */}
      <section aria-label="Hacker News" />
    </main>
  );
}
