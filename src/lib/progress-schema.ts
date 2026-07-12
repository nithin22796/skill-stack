import { z } from "zod";

const baseEvent = {
  timestamp: z.string(),
};

const roadmapViewEvent = z.object({
  type: z.literal("roadmap_view"),
  roadmapId: z.string(),
  ...baseEvent,
});

const topicViewEvent = z.object({
  type: z.literal("topic_view"),
  roadmapId: z.string(),
  topicId: z.string(),
  ...baseEvent,
});

const topicCompletedEvent = z.object({
  type: z.literal("topic_completed"),
  roadmapId: z.string(),
  topicId: z.string(),
  ...baseEvent,
});

const quizAttemptEvent = z.object({
  type: z.literal("quiz_attempt"),
  roadmapId: z.string(),
  topicId: z.string(),
  score: z.number(),
  total: z.number(),
  answers: z.array(
    z.object({
      questionIndex: z.number(),
      selected: z.number(),
      correct: z.boolean(),
    })
  ),
  ...baseEvent,
});

const blogReadEvent = z.object({
  type: z.literal("blog_read"),
  postId: z.string(),
  ...baseEvent,
});

export const progressEventSchema = z.discriminatedUnion("type", [
  roadmapViewEvent,
  topicViewEvent,
  topicCompletedEvent,
  quizAttemptEvent,
  blogReadEvent,
]);

export const progressFileSchema = z.object({
  version: z.literal(1),
  events: z.array(progressEventSchema),
});

export type ProgressEvent = z.infer<typeof progressEventSchema>;
export type ProgressFile = z.infer<typeof progressFileSchema>;

// Plain `Omit` does not distribute over a union — it collapses to only the
// keys common across every member. This variant re-distributes over each
// union member first, so `NewProgressEvent` still discriminates correctly.
export type NewProgressEvent = ProgressEvent extends infer E
  ? E extends { timestamp: string }
    ? Omit<E, "timestamp">
    : never
  : never;

export function parseProgressFile(raw: unknown): ProgressFile {
  return progressFileSchema.parse(raw);
}
