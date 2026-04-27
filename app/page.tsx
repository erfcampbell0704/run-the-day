import Greeting from "@/components/greeting";
import WeatherWidget from "@/components/weather-widget";
import HnWidget from "@/components/hn-widget";

export default function Home() {
  return (
    <main className="max-w-160 mx-auto px-4 py-10 w-full flex flex-col gap-8">
      <section aria-label="Greeting">
        <Greeting />
      </section>

      {/* Weather */}
      <section aria-label="Weather">
        <WeatherWidget />
      </section>

      {/* Hacker News */}
      <section aria-label="Hacker News">
        <HnWidget />
      </section>
    </main>
  );
}
