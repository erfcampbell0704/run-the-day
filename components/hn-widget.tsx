"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type Story = {
  objectID: string;
  title: string;
  url: string | null;
  points: number;
};

function domain(url: string | null): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

export default function HnWidget() {
  const [stories, setStories] = useState<Story[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const res = await fetch(
          "https://hn.algolia.com/api/v1/search?tags=front_page&numericFilters=points%3E50&hitsPerPage=5"
        );
        if (!res.ok) throw new Error("hn fetch failed");
        const data = await res.json();
        setStories(data.hits);
      } catch {
        setError(true);
      }
    };

    fetchStories();
  }, []);

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="font-heading text-lg flex items-center gap-2">
          <span
            className="inline-flex items-center justify-center w-5 h-5 rounded text-[10px] font-bold text-white"
            style={{ background: "#FF6600" }}
            aria-hidden="true"
          >
            Y
          </span>
          Hacker News
        </CardTitle>
      </CardHeader>
      <CardContent>
        {error ? (
          <p className="text-sm text-muted-foreground">
            Couldn&apos;t load stories.
          </p>
        ) : !stories ? (
          <ol className="flex flex-col divide-y divide-border">
            {Array.from({ length: 5 }).map((_, i) => (
              <li key={i} className="flex gap-3 py-3 first:pt-0 last:pb-0">
                <Skeleton className="h-4 w-4 shrink-0 mt-0.5 rounded" />
                <div className="flex flex-col gap-1.5 flex-1">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-3 w-28" />
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <ol className="flex flex-col divide-y divide-border">
            {stories.map((story, i) => (
              <li key={story.objectID} className="flex gap-3 py-3 first:pt-0 last:pb-0 group">
                <span
                  className="text-sm font-bold tabular-nums w-4 shrink-0 pt-0.5"
                  style={{ color: "#FF6600" }}
                >
                  {i + 1}
                </span>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <a
                    href={story.url ?? `https://news.ycombinator.com/item?id=${story.objectID}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm leading-snug font-medium group-hover:text-foreground text-foreground/90 transition-colors"
                  >
                    {story.title}
                  </a>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    {domain(story.url) && (
                      <>
                        <span className="truncate">{domain(story.url)}</span>
                        <span aria-hidden="true">·</span>
                      </>
                    )}
                    <span>{story.points} pts</span>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}
