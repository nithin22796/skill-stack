import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  ProgressEvent,
  ProgressFile,
  NewProgressEvent,
  parseProgressFile,
} from "./progress-schema";

type ProgressState = {
  events: ProgressEvent[];
  logEvent: (event: NewProgressEvent) => void;
  importEvents: (raw: unknown) => void;
  exportFile: () => ProgressFile;
  isTopicCompleted: (roadmapId: string, topicId: string) => boolean;
  bestQuizScore: (roadmapId: string, topicId: string) => number | null;
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      events: [],

      logEvent: (event) => {
        const withTimestamp = {
          ...event,
          timestamp: new Date().toISOString(),
        } as ProgressEvent;
        set((state) => ({ events: [...state.events, withTimestamp] }));
      },

      importEvents: (raw) => {
        const parsed = parseProgressFile(raw);
        set((state) => ({ events: [...state.events, ...parsed.events] }));
      },

      exportFile: () => ({
        version: 1,
        events: get().events,
      }),

      isTopicCompleted: (roadmapId, topicId) =>
        get().events.some(
          (e) =>
            e.type === "topic_completed" &&
            e.roadmapId === roadmapId &&
            e.topicId === topicId
        ),

      bestQuizScore: (roadmapId, topicId) => {
        const attempts = get().events.filter(
          (e): e is Extract<ProgressEvent, { type: "quiz_attempt" }> =>
            e.type === "quiz_attempt" &&
            e.roadmapId === roadmapId &&
            e.topicId === topicId
        );
        if (attempts.length === 0) return null;
        return Math.max(...attempts.map((a) => a.score / a.total));
      },
    }),
    { name: "skill-stack-progress" }
  )
);
