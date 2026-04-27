"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type Story = {
  objectID: string;
  title: string;
  url: string | null;
  points: number;
  num_comments: number;
  created_at: string;
  _tags: string[];
};

function domain(url: string | null): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const h = Math.floor(diff / 3_600_000);
  if (h < 1) return "just now";
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

type StoryPrefix = "Ask HN" | "Show HN" | "Tell HN" | "Launch HN" | null;

function parseTitle(title: string): { prefix: StoryPrefix; rest: string } {
  const m = title.match(/^(Ask HN|Show HN|Tell HN|Launch HN):\s*(.*)/i);
  if (m) return { prefix: m[1] as StoryPrefix, rest: m[2] };
  return { prefix: null, rest: title };
}

function storyTag(tags: string[]): StoryPrefix {
  if (tags.includes("ask_hn")) return "Ask HN";
  if (tags.includes("show_hn")) return "Show HN";
  return null;
}

const PREFIX_COLORS: Record<string, string> = {
  "Ask HN": "bg-blue-500/15 text-blue-400",
  "Show HN": "bg-emerald-500/15 text-emerald-400",
  "Tell HN": "bg-violet-500/15 text-violet-400",
  "Launch HN": "bg-amber-500/15 text-amber-400",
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
      <CardHeader className="pb-2">
        <CardTitle className="font-heading text-lg flex items-center gap-2">
          <span
            className="inline-flex items-center justify-center w-5 h-5 rounded text-[10px] font-black text-white shrink-0"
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
              <li key={i} className="flex gap-3 py-3.5 first:pt-0 last:pb-0">
                <Skeleton className="h-4 w-4 shrink-0 mt-0.5 rounded" />
                <div className="flex flex-col gap-2 flex-1">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-3 w-40" />
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <ol className="flex flex-col divide-y divide-border">
            {stories.map((story, i) => {
              const { prefix, rest } = parseTitle(story.title);
              const tag = prefix ?? storyTag(story._tags);
              const hnUrl = `https://news.ycombinator.com/item?id=${story.objectID}`;
              const articleUrl = story.url ?? hnUrl;
              const host = domain(story.url);

              return (
                <li
                  key={story.objectID}
                  className="flex gap-3 py-3.5 first:pt-0 last:pb-0 group rounded-sm -mx-1 px-1 transition-colors hover:bg-muted/40"
                >
                  <span
                    className="text-sm font-bold tabular-nums w-4 shrink-0 pt-0.5 leading-none"
                    style={{ color: "#FF6600" }}
                  >
                    {i + 1}
                  </span>
                  <div className="flex flex-col gap-1 min-w-0 flex-1">
                    {/* Title row */}
                    <div className="flex items-start gap-1.5 flex-wrap">
                      {tag && (
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 uppercase tracking-wide mt-px ${PREFIX_COLORS[tag] ?? "bg-muted text-muted-foreground"}`}
                        >
                          {tag}
                        </span>
                      )}
                      <a
                        href={articleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm leading-snug font-medium text-foreground/90 hover:text-foreground transition-colors"
                      >
                        {tag ? rest : story.title}
                      </a>
                    </div>

                    {/* Meta row */}
                    <div className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
                      {host && (
                        <>
                          <span className="truncate max-w-30">{host}</span>
                          <span aria-hidden="true" className="text-muted-foreground/40">·</span>
                        </>
                      )}
                      <span>{story.points} pts</span>
                      <span aria-hidden="true" className="text-muted-foreground/40">·</span>
                      <span>{timeAgo(story.created_at)}</span>
                      <span aria-hidden="true" className="text-muted-foreground/40">·</span>
                      <a
                        href={hnUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-foreground transition-colors"
                      >
                        {story.num_comments} comments
                      </a>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}
