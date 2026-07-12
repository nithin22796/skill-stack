"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useProgressStore } from "@/lib/progress-store";
import type { QuizQuestion } from "@/lib/content";

export function QuizForm({
  roadmapId,
  topicId,
  questions,
}: {
  roadmapId: string;
  topicId: string;
  questions: QuizQuestion[];
}) {
  const logEvent = useProgressStore((s) => s.logEvent);
  const [selected, setSelected] = useState<(number | null)[]>(
    questions.map(() => null)
  );
  const [submitted, setSubmitted] = useState(false);

  const score = questions.reduce(
    (total, q, i) => total + (selected[i] === q.correct ? 1 : 0),
    0
  );

  function handleSelect(questionIndex: number, optionIndex: number) {
    if (submitted) return;
    setSelected((prev) =>
      prev.map((v, i) => (i === questionIndex ? optionIndex : v))
    );
  }

  function handleSubmit() {
    setSubmitted(true);
    logEvent({
      type: "quiz_attempt",
      roadmapId,
      topicId,
      score,
      total: questions.length,
      answers: questions.map((q, i) => ({
        questionIndex: i,
        selected: selected[i] ?? -1,
        correct: selected[i] === q.correct,
      })),
    });
    if (score === questions.length) {
      logEvent({ type: "topic_completed", roadmapId, topicId });
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {questions.map((q, qi) => (
        <Card key={qi}>
          <CardHeader>
            <CardTitle className="text-base">{q.question}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {q.options.map((option, oi) => {
              const isSelected = selected[qi] === oi;
              const isCorrectAnswer = submitted && oi === q.correct;
              const isWrongSelection =
                submitted && isSelected && oi !== q.correct;
              return (
                <button
                  key={oi}
                  type="button"
                  onClick={() => handleSelect(qi, oi)}
                  disabled={submitted}
                  className={`rounded-md border px-3 py-2 text-left text-sm transition-colors ${
                    isCorrectAnswer
                      ? "border-green-500 bg-green-50 dark:bg-green-950"
                      : isWrongSelection
                        ? "border-red-500 bg-red-50 dark:bg-red-950"
                        : isSelected
                          ? "border-primary"
                          : "border-input"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </CardContent>
        </Card>
      ))}

      {!submitted ? (
        <Button
          onClick={handleSubmit}
          disabled={selected.some((s) => s === null)}
        >
          Submit quiz
        </Button>
      ) : (
        <p className="font-medium">
          Score: {score} / {questions.length}
        </p>
      )}
    </div>
  );
}
