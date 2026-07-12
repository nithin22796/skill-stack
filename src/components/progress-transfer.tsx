"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useProgressStore } from "@/lib/progress-store";

export function ProgressTransfer() {
  const exportFile = useProgressStore((s) => s.exportFile);
  const importEvents = useProgressStore((s) => s.importEvents);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  function handleDownload() {
    const blob = new Blob([JSON.stringify(exportFile(), null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "skill-stack-progress.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    try {
      const text = await file.text();
      importEvents(JSON.parse(text));
    } catch {
      setError("That file isn't a valid Skill Stack progress file.");
    } finally {
      e.target.value = "";
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        <Button variant="outline" onClick={handleDownload}>
          Download progress
        </Button>
        <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
          Upload progress
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={handleUpload}
        />
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
