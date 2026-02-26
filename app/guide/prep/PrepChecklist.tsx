"use client";

import { useEffect, useState } from "react";

const DEFAULT_ITEMS = [
  "准备食盆、水盆",
  "准备猫砂盆/狗厕所",
  "准备窝或笼子",
  "准备基础药品（驱虫等）",
  "确认附近宠物医院",
  "做好封窗/门（防逃逸）",
];

export function PrepChecklist({ storageKey }: { storageKey: string }) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setChecked(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, [storageKey]);

  useEffect(() => {
    if (Object.keys(checked).length === 0) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(checked));
    } catch {
      // ignore
    }
  }, [checked, storageKey]);

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <ul className="space-y-2 border border-zinc-200 dark:border-zinc-700 rounded-xl p-4">
      {DEFAULT_ITEMS.map((label, i) => {
        const id = `prep-${i}`;
        return (
          <li key={id} className="flex items-center gap-3">
            <input
              type="checkbox"
              id={id}
              checked={!!checked[id]}
              onChange={() => toggle(id)}
              className="rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor={id} className="text-zinc-800 dark:text-zinc-200 cursor-pointer">
              {label}
            </label>
          </li>
        );
      })}
    </ul>
  );
}
