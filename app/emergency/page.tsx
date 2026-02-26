"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { EmergencyDecisionTree, type CheckStepNode } from "@/components/EmergencyDecisionTree";

type EmergencyCard = {
  id: string;
  symptom: string;
  check_steps: CheckStepNode | null;
  action_advice: string | null;
};

export default function EmergencyPage() {
  const [cards, setCards] = useState<EmergencyCard[]>([]);
  const [selected, setSelected] = useState<EmergencyCard | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("emergency_cards")
      .select("id, symptom, check_steps, action_advice")
      .then(({ data }) => setCards(data ?? []));
  }, []);

  const filtered = search.trim()
    ? cards.filter((c) => c.symptom.toLowerCase().includes(search.trim().toLowerCase()))
    : cards;

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">急救卡查询</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        按症状选择，跟随决策树得到处置建议。
      </p>
      <input
        type="search"
        placeholder="搜索症状…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 px-3 py-2 text-zinc-900 dark:text-white mb-6"
      />
      <div className="flex flex-wrap gap-2 mb-8">
        {filtered.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSelected(selected?.id === c.id ? null : c)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              selected?.id === c.id
                ? "bg-blue-600 text-white"
                : "bg-zinc-200 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-300 dark:hover:bg-zinc-600"
            }`}
          >
            {c.symptom}
          </button>
        ))}
      </div>
      {selected && (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 p-6 bg-white dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
            症状：{selected.symptom}
          </h2>
          {selected.check_steps ? (
            <EmergencyDecisionTree node={selected.check_steps} defaultAdvice={selected.action_advice} />
          ) : (
            <p className="text-zinc-600 dark:text-zinc-400">
              {selected.action_advice || "请遵医嘱或联系附近宠物医院。"}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
