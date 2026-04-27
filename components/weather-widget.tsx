"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type WeatherData = {
  current: {
    temperature_2m: number;
    uv_index: number;
    apparent_temperature: number;
    weather_code: number;
  };
  daily: {
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
  aqi: number | null;
};

function weatherEmoji(code: number): string {
  if (code === 0) return "☀️";
  if (code <= 2) return "🌤️";
  if (code === 3) return "☁️";
  if (code <= 48) return "🌫️";
  if (code <= 67) return "🌧️";
  if (code <= 77) return "🌨️";
  if (code <= 82) return "🌦️";
  return "⛈️";
}

function uvColor(uv: number): string {
  if (uv < 3) return "bg-emerald-500/20 text-emerald-400";
  if (uv < 6) return "bg-yellow-500/20 text-yellow-400";
  if (uv < 8) return "bg-orange-500/20 text-orange-400";
  if (uv < 11) return "bg-red-500/20 text-red-400";
  return "bg-purple-500/20 text-purple-400";
}

function uvLabel(uv: number): string {
  if (uv < 3) return "Low";
  if (uv < 6) return "Moderate";
  if (uv < 8) return "High";
  if (uv < 11) return "Very High";
  return "Extreme";
}

function aqiColor(aqi: number): string {
  if (aqi <= 50) return "bg-emerald-500/20 text-emerald-400";
  if (aqi <= 100) return "bg-yellow-500/20 text-yellow-400";
  if (aqi <= 150) return "bg-orange-500/20 text-orange-400";
  if (aqi <= 200) return "bg-red-500/20 text-red-400";
  return "bg-purple-500/20 text-purple-400";
}

function aqiLabel(aqi: number): string {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Moderate";
  if (aqi <= 150) return "Sensitive";
  if (aqi <= 200) return "Unhealthy";
  if (aqi <= 300) return "Very Unhealthy";
  return "Hazardous";
}

export default function WeatherWidget() {
  const [data, setData] = useState<WeatherData | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const [weatherRes, aqiRes] = await Promise.all([
          fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=27.95&longitude=-82.46&current=temperature_2m,uv_index,apparent_temperature,weather_code&daily=temperature_2m_max,temperature_2m_min&temperature_unit=fahrenheit&timezone=America%2FNew_York&forecast_days=1"
          ),
          fetch(
            "https://air-quality-api.open-meteo.com/v1/air-quality?latitude=27.95&longitude=-82.46&current=us_aqi"
          ),
        ]);

        if (!weatherRes.ok) throw new Error("weather fetch failed");

        const weather = await weatherRes.json();
        let aqi: number | null = null;
        if (aqiRes.ok) {
          const aqiData = await aqiRes.json();
          aqi = aqiData?.current?.us_aqi ?? null;
        }

        setData({ current: weather.current, daily: weather.daily, aqi });
      } catch {
        setError(true);
      }
    };

    fetchWeather();
  }, []);

  const high = data ? Math.round(data.daily.temperature_2m_max[0]) : null;
  const low = data ? Math.round(data.daily.temperature_2m_min[0]) : null;
  const range = high !== null && low !== null ? high - low : 0;

  return (
    <Card className="overflow-hidden">
      <CardContent className="pt-5 pb-5">
        {error ? (
          <p className="text-sm text-muted-foreground">
            Couldn&apos;t load weather data.
          </p>
        ) : !data ? (
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-4">
              <Skeleton className="h-14 w-14 rounded-full" />
              <div className="flex flex-col gap-2">
                <Skeleton className="h-10 w-24" />
                <Skeleton className="h-4 w-32" />
              </div>
            </div>
            <Skeleton className="h-2 w-full rounded-full" />
            <div className="flex gap-2">
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="h-6 w-20 rounded-full" />
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {/* Top row: icon + temp + location */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <span className="text-5xl leading-none" role="img" aria-label="weather">
                  {weatherEmoji(data.current.weather_code)}
                </span>
                <div>
                  <p className="text-5xl font-semibold tabular-nums leading-none">
                    {Math.round(data.current.temperature_2m)}°
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Feels {Math.round(data.current.apparent_temperature)}°
                  </p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground tracking-widest uppercase pt-1">
                Tampa, FL
              </p>
            </div>

            {/* Temp range bar */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>L {low}°</span>
                <span>H {high}°</span>
              </div>
              <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full time-accent-bg"
                  style={{
                    marginLeft: `${((Math.round(data.current.temperature_2m) - low!) / range) * 60}%`,
                    width: "8%",
                  }}
                />
              </div>
            </div>

            {/* Badges */}
            <div className="flex gap-2 flex-wrap">
              <span
                className={`text-xs font-medium px-2.5 py-1 rounded-full ${uvColor(data.current.uv_index)}`}
              >
                UV {Math.round(data.current.uv_index)} · {uvLabel(data.current.uv_index)}
              </span>
              {data.aqi !== null && (
                <span
                  className={`text-xs font-medium px-2.5 py-1 rounded-full ${aqiColor(data.aqi)}`}
                >
                  AQI {data.aqi} · {aqiLabel(data.aqi)}
                </span>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
