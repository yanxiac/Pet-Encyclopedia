"use client";

import { useState } from "react";

export type CheckStepNode =
  | { question: string; yes?: CheckStepNode | string; no?: CheckStepNode | string }
  | string;

export function EmergencyDecisionTree({
  node,
  defaultAdvice,
}: {
  node: CheckStepNode;
  defaultAdvice: string | null;
}) {
  const [chosen, setChosen] = useState<"yes" | "no" | null>(null);

  if (typeof node === "string") {
    return (
      <p className="text-zinc-800 dark:text-zinc-200 font-medium p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30">
        {node}
      </p>
    );
  }

  const step = node as { question: string; yes?: CheckStepNode | string; no?: CheckStepNode | string };
  const next = chosen ? step[chosen] : null;

  if (next !== undefined && next !== null && chosen !== null) {
    if (typeof next === "string") {
      return (
        <div className="space-y-4">
          <p className="text-zinc-800 dark:text-zinc-200 font-medium">{step.question}</p>
          <p className="text-zinc-800 dark:text-zinc-200 font-medium p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30">
            {next}
          </p>
        </div>
      );
    }
    return (
      <div className="space-y-4">
        <p className="text-zinc-800 dark:text-zinc-200 font-medium">{step.question}</p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setChosen("yes")}
            className="rounded-lg bg-zinc-200 dark:bg-zinc-700 px-4 py-2 text-sm font-medium"
          >
            是
          </button>
          <button
            type="button"
            onClick={() => setChosen("no")}
            className="rounded-lg bg-zinc-200 dark:bg-zinc-700 px-4 py-2 text-sm font-medium"
          >
            否
          </button>
        </div>
        <div className="pl-4 border-l-2 border-zinc-200 dark:border-zinc-700">
          <EmergencyDecisionTree node={next} defaultAdvice={defaultAdvice} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-zinc-800 dark:text-zinc-200 font-medium">{step.question}</p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setChosen("yes")}
          className="rounded-lg bg-zinc-200 dark:bg-zinc-700 px-4 py-2 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-300 dark:hover:bg-zinc-600"
        >
          是
        </button>
        <button
          type="button"
          onClick={() => setChosen("no")}
          className="rounded-lg bg-zinc-200 dark:bg-zinc-700 px-4 py-2 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-300 dark:hover:bg-zinc-600"
        >
          否
        </button>
      </div>
    </div>
  );
}
