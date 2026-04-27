"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type WeatherData = {
  current: {
    temperature_2m: number;
    uv_index: number;
    apparent_temperature: number;
  };
  daily: {
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
  aqi: number | null;
};

function uvLabel(uv: number): string {
  if (uv < 3) return "Low";
  if (uv < 6) return "Moderate";
  if (uv < 8) return "High";
  if (uv < 11) return "Very High";
  return "Extreme";
}

function aqiLabel(aqi: number): string {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Moderate";
  if (aqi <= 150) return "Unhealthy for sensitive groups";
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
            "https://api.open-meteo.com/v1/forecast?latitude=27.95&longitude=-82.46&current=temperature_2m,uv_index,apparent_temperature&daily=temperature_2m_max,temperature_2m_min&temperature_unit=fahrenheit&timezone=America%2FNew_York&forecast_days=1"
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

        setData({
          current: weather.current,
          daily: weather.daily,
          aqi,
        });
      } catch {
        setError(true);
      }
    };

    fetchWeather();
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-lg">Weather · Tampa</CardTitle>
      </CardHeader>
      <CardContent>
        {error ? (
          <p className="text-sm text-muted-foreground">
            Couldn&apos;t load weather data.
          </p>
        ) : !data ? (
          <div className="flex flex-col gap-2">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-4 w-36" />
          </div>
        ) : (
          <div className="flex flex-col gap-1">
            <p className="text-4xl font-semibold tabular-nums">
              {Math.round(data.current.temperature_2m)}°F
            </p>
            <p className="text-sm text-muted-foreground">
              Feels like {Math.round(data.current.apparent_temperature)}°F ·{" "}
              High {Math.round(data.daily.temperature_2m_max[0])}° / Low{" "}
              {Math.round(data.daily.temperature_2m_min[0])}°
            </p>
            <p className="text-sm text-muted-foreground">
              UV {Math.round(data.current.uv_index)} ({uvLabel(data.current.uv_index)})
              {data.aqi !== null &&
                ` · AQI ${data.aqi} (${aqiLabel(data.aqi)})`}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
