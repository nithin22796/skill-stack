"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useProgressStore } from "@/lib/progress-store";
import type { Topic } from "@/lib/content";

export function RoadmapSidebar({
  roadmapSlug,
  roadmapTitle,
  topics,
  currentTopicSlug,
}: {
  roadmapSlug: string;
  roadmapTitle: string;
  topics: Topic[];
  currentTopicSlug?: string;
}) {
  const isTopicCompleted = useProgressStore((s) => s.isTopicCompleted);
  const completedCount = topics.filter((t) =>
    isTopicCompleted(roadmapSlug, t.slug)
  ).length;

  return (
    <nav className="flex flex-col gap-4">
      <div>
        <Link
          href={`/roadmaps/${roadmapSlug}`}
          className="text-sm font-semibold hover:text-primary"
        >
          {roadmapTitle}
        </Link>
        <div className="mt-2 flex items-center gap-2">
          <Progress
            value={(completedCount / topics.length) * 100}
            className="h-1.5"
          />
          <span className="whitespace-nowrap text-xs text-muted-foreground">
            {completedCount}/{topics.length}
          </span>
        </div>
      </div>

      <ol className="flex flex-col gap-1">
        {topics.map((topic, index) => {
          const completed = isTopicCompleted(roadmapSlug, topic.slug);
          const isCurrent = topic.slug === currentTopicSlug;
          return (
            <li key={topic.slug}>
              <Link
                href={`/roadmaps/${roadmapSlug}/${topic.slug}`}
                className={`flex items-center gap-2 rounded-md px-2.5 py-1.5 text-sm transition-colors ${
                  isCurrent
                    ? "bg-primary/10 font-medium text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <span className="flex size-4 shrink-0 items-center justify-center text-xs">
                  {completed ? (
                    <Check className="size-3.5 text-green-600" />
                  ) : (
                    index + 1
                  )}
                </span>
                {topic.title}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
