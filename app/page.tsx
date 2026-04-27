import Greeting      from "@/components/greeting";
import DailyQuote    from "@/components/daily-quote";
import WeatherWidget from "@/components/weather-widget";
import HnWidget      from "@/components/hn-widget";
import TimeTheme     from "@/components/time-theme";
import WeatherBackground from "@/components/weather-background";

export default function Home() {
  return (
    <>
      <TimeTheme />
      <WeatherBackground />
      <main className="max-w-160 mx-auto px-4 py-12 w-full flex flex-col gap-8">
        <section
          aria-label="Greeting"
          className="animate-fade-up"
          style={{ animationDelay: "0ms" }}
        >
          <Greeting />
        </section>

        <section
          aria-label="Quote"
          className="animate-fade-up"
          style={{ animationDelay: "60ms" }}
        >
          <DailyQuote />
        </section>

        <section
          aria-label="Weather"
          className="animate-fade-up"
          style={{ animationDelay: "130ms" }}
        >
          <WeatherWidget />
        </section>

        <section
          aria-label="Hacker News"
          className="animate-fade-up"
          style={{ animationDelay: "200ms" }}
        >
          <HnWidget />
        </section>
      </main>
    </>
  );
}
