"use client";

import Link from "next/link";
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

  return (
    <ol className="flex flex-col gap-2">
      {topics.map((topic, index) => {
        const completed = isTopicCompleted(roadmapSlug, topic.slug);
        return (
          <li key={topic.slug}>
            <Link
              href={`/roadmaps/${roadmapSlug}/${topic.slug}`}
              className="flex items-center gap-3 rounded-md border px-4 py-3 hover:border-primary"
            >
              <span className="text-sm text-muted-foreground">
                {index + 1}.
              </span>
              <span className="flex-1">{topic.title}</span>
              {completed && <span className="text-green-600">✓</span>}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
