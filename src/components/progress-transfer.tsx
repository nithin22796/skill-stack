"use client";

import { useRef, useState } from "react";
import { Download, Upload } from "lucide-react";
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
    <div className="relative flex items-center gap-1 rounded-full border bg-background p-1">
      <Button
        variant="ghost"
        size="icon-sm"
        title="Download progress"
        aria-label="Download progress"
        onClick={handleDownload}
      >
        <Download className="size-4" />
      </Button>
      <div className="h-4 w-px bg-border" />
      <Button
        variant="ghost"
        size="icon-sm"
        title="Upload progress"
        aria-label="Upload progress"
        onClick={() => fileInputRef.current?.click()}
      >
        <Upload className="size-4" />
      </Button>
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json"
        className="hidden"
        onChange={handleUpload}
      />
      {error && (
        <p className="absolute top-full right-0 mt-2 w-56 rounded-md border bg-destructive/10 px-2.5 py-1.5 text-xs text-destructive shadow-sm">
          {error}
        </p>
      )}
    </div>
  );
}
