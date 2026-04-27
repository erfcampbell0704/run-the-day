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
      <CardHeader>
        <CardTitle className="font-heading text-lg">Hacker News</CardTitle>
      </CardHeader>
      <CardContent>
        {error ? (
          <p className="text-sm text-muted-foreground">
            Couldn&apos;t load stories.
          </p>
        ) : !stories ? (
          <ol className="flex flex-col gap-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <li key={i} className="flex flex-col gap-1">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-3 w-16" />
              </li>
            ))}
          </ol>
        ) : (
          <ol className="flex flex-col gap-4">
            {stories.map((story, i) => (
              <li key={story.objectID} className="flex gap-3 items-start">
                <span className="text-muted-foreground text-sm tabular-nums w-4 shrink-0 pt-px">
                  {i + 1}.
                </span>
                <div className="flex flex-col gap-0.5">
                  <a
                    href={story.url ?? `https://news.ycombinator.com/item?id=${story.objectID}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm leading-snug hover:underline underline-offset-2"
                  >
                    {story.title}
                  </a>
                  <span className="text-xs text-muted-foreground">
                    {story.points} pts
                  </span>
                </div>
              </li>
            ))}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}
