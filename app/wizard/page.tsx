"use client";

import { useWizardStore, getMatchResult } from "@/store/wizard";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useState } from "react";

const QUESTIONS: { key: string; label: string; options: { value: number; label: string }[] }[] = [
  { key: "space", label: "居住空间", options: [{ value: 1, label: "小户型/单间" }, { value: 2, label: "两居" }, { value: 3, label: "三居及以上/有院子" }] },
  { key: "energy", label: "能接受的日常运动量", options: [{ value: 1, label: "很少，希望宠物安静" }, { value: 2, label: "中等，每天能遛/玩一会" }, { value: 3, label: "大，喜欢户外和长时间互动" }] },
  { key: "time", label: "每天可陪伴时间", options: [{ value: 1, label: "1 小时以内" }, { value: 2, label: "1～2 小时" }, { value: 3, label: "2 小时以上" }] },
];

export default function WizardPage() {
  const { step, answers, setStep, setAnswer, reset } = useWizardStore();
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const totalSteps = QUESTIONS.length;
  const isLastStep = step === totalSteps - 1;
  const isResult = step >= totalSteps;
  const result = isResult ? getMatchResult(answers) : null;

  const handleNext = () => {
    if (isLastStep) {
      setStep(step + 1);
    } else {
      setStep(step + 1);
    }
  };

  const handleSaveReport = async () => {
    if (!result) return;
    setSaving(true);
    setSaveError(null);
    const supabase = createClient();
    const { data: { session } } = await supabase.auth.getSession();
    const user = session?.user;
    if (!user) {
      setSaveError("请先登录后再保存。");
      setSaving(false);
      return;
    }
    const { error: profileError } = await supabase
      .from("profiles")
      .upsert({ id: user.id, display_name: user.email ?? "" }, { onConflict: "id" });
    if (profileError) {
      setSaveError("保存用户信息失败：" + profileError.message);
      setSaving(false);
      return;
    }
    const { error: insertError } = await supabase.from("pets").insert({
      owner_id: user.id,
      name: result.name,
      species: result.species,
      arrival_date: new Date().toISOString().slice(0, 10),
    });
    if (insertError) {
      setSaveError("保存失败：" + insertError.message);
      setSaving(false);
      return;
    }
    setSaving(false);
    reset();
    router.push("/dashboard");
    router.refresh();
  };

  if (isResult && result) {
    return (
      <div className="max-w-lg mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">匹配结果</h1>
        <div className="p-6 rounded-xl bg-zinc-100 dark:bg-zinc-800 space-y-2">
          <p className="text-lg font-medium text-zinc-900 dark:text-white">推荐：{result.species}</p>
          <p className="text-zinc-600 dark:text-zinc-400">{result.tips}</p>
        </div>
        {saveError && (
          <p className="mt-4 text-sm text-red-600">{saveError}</p>
        )}
        <div className="mt-8 flex gap-4">
          <button
            onClick={handleSaveReport}
            disabled={saving}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? "保存中…" : "保存到我的毛孩子"}
          </button>
          <button
            onClick={() => { reset(); setStep(0); }}
            className="rounded-lg border border-zinc-300 dark:border-zinc-600 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            重新测试
          </button>
        </div>
        <Link href="/dashboard" className="mt-4 inline-block text-sm text-blue-600">进入控制台</Link>
      </div>
    );
  }

  const q = QUESTIONS[step];
  if (!q) return null;

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <p className="text-sm text-zinc-500 mb-4">第 {step + 1} / {totalSteps} 题</p>
      <h2 className="text-xl font-semibold text-zinc-900 dark:text-white mb-6">{q.label}</h2>
      <div className="space-y-2">
        {q.options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => {
              setAnswer(q.key, opt.value);
              if (isLastStep) handleNext();
              else setStep(step + 1);
            }}
            className="w-full text-left rounded-lg border border-zinc-300 dark:border-zinc-600 px-4 py-3 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition"
          >
            {opt.label}
          </button>
        ))}
      </div>
      <div className="mt-8 flex justify-between">
        <button
          type="button"
          onClick={() => setStep(Math.max(0, step - 1))}
          className="text-sm text-zinc-500 hover:text-zinc-700"
        >
          上一题
        </button>
        {!isLastStep && (
          <button
            type="button"
            onClick={handleNext}
            disabled={answers[q.key] === undefined}
            className="text-sm text-blue-600 hover:text-blue-700 disabled:opacity-50"
          >
            下一题
          </button>
        )}
      </div>
    </div>
  );
}
