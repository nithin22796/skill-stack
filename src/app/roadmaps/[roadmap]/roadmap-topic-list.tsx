"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useProgressStore } from "@/lib/progress-store";
import type { Topic } from "@/lib/content";

export function RoadmapTopicList({
  roadmapSlug,
  topics,
}: {
  roadmapSlug: string;
  topics: Topic[];
}) {
  const isTopicCompleted = useProgressStore((s) => s.isTopicCompleted);
  const completedCount = topics.filter((t) =>
    isTopicCompleted(roadmapSlug, t.slug)
  ).length;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-3">
        <Progress
          value={(completedCount / topics.length) * 100}
          className="h-2"
        />
        <span className="whitespace-nowrap text-sm text-muted-foreground">
          {completedCount}/{topics.length} complete
        </span>
      </div>

      <ol className="relative flex flex-col items-center">
        <div
          aria-hidden
          className="absolute top-6 bottom-6 left-1/2 w-0.5 -translate-x-1/2 bg-gradient-to-b from-primary/60 via-border to-border"
        />

        {topics.map((topic, index) => {
          const completed = isTopicCompleted(roadmapSlug, topic.slug);
          const isLast = index === topics.length - 1;
          return (
            <li key={topic.slug} className="relative flex w-full flex-col items-center">
              <Link
                href={`/roadmaps/${roadmapSlug}/${topic.slug}`}
                className="group z-10 flex w-full max-w-sm items-center gap-3 rounded-xl border bg-card px-5 py-3.5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
              >
                <span
                  className={`flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                    completed
                      ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
                      : "bg-primary/10 text-primary"
                  }`}
                >
                  {completed ? <Check className="size-4" /> : index + 1}
                </span>
                <span className="flex-1 text-center font-medium">
                  {topic.title}
                </span>
              </Link>
              {!isLast && <div className="h-8" />}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
