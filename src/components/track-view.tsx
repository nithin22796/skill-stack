"use client";

import { useEffect } from "react";
import { useProgressStore } from "@/lib/progress-store";
import type { NewProgressEvent } from "@/lib/progress-schema";

export function TrackView({ event }: { event: NewProgressEvent }) {
  const logEvent = useProgressStore((s) => s.logEvent);

  useEffect(() => {
    logEvent(event);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
