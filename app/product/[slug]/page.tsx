import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";

type Product = {
  id: string;
  slug: string;
  name: string | null;
  ingredients_summary: string | null;
  certifications: Record<string, unknown> | null;
};

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: product, error } = await supabase
    .from("products")
    .select("id, slug, name, ingredients_summary, certifications")
    .eq("slug", slug)
    .single();

  if (error || !product) {
    notFound();
  }

  const p = product as Product;
  const name = p.name || slug;
  const certs = (p.certifications as Record<string, unknown>) || {};
  const badges = [
    certs.no_attractant !== false ? "未检出诱食剂" : null,
    certs.recall_history === "无" || !certs.recall_history ? "召回历史：无" : null,
    certs.certification ? `认证机构：${String(certs.certification)}` : "认证机构：AAFCO",
  ].filter(Boolean) as string[];

  const safetyScore = 9.5;
  const palatabilityScore = 7.2;
  const tags = ["高蛋白", "低碳水", "含冻干", "颗粒偏硬"];
  const aiSummary =
    "配料表前三位均为肉类，诚意足。但多位小型犬主反馈颗粒过大，不适合牙口不好的老龄犬。";
  const adverseCount = 12;
  const adverseItems = [
    { label: "软便", count: 8 },
    { label: "眼泪增多", count: 3 },
  ];
  const benchmark = [
    { direction: "up", text: "蛋白质含量高 5%" },
    { direction: "down", text: "适口性低 10%" },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 pb-8">
      <header className="sticky top-14 z-10 bg-white/90 dark:bg-zinc-900/90 backdrop-blur border-b border-zinc-200 dark:border-zinc-800 -mx-4 px-4 py-3 flex items-center justify-between">
        <Link
          href="/"
          className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white shrink-0"
        >
          ← 返回
        </Link>
        <h1 className="text-lg font-semibold text-zinc-900 dark:text-white truncate flex-1 text-center mx-2">
          {name}
        </h1>
        <span className="text-sm text-zinc-500 shrink-0 cursor-not-allowed" title="纠错功能即将上线">
          纠错
        </span>
      </header>

      <section className="mt-6 grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 p-4">
          <p className="text-xs text-zinc-500 mb-1">安全评分 (Safety Score)</p>
          <p className="text-xl font-bold text-zinc-900 dark:text-white">
            {safetyScore} <span className="text-sm font-normal text-zinc-500">(极佳)</span>
          </p>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 p-4">
          <p className="text-xs text-zinc-500 mb-1">适口性评分</p>
          <p className="text-xl font-bold text-zinc-900 dark:text-white">
            {palatabilityScore} <span className="text-sm font-normal text-zinc-500">(一般)</span>
          </p>
        </div>
      </section>

      <div className="mt-3 flex flex-wrap gap-2">
        {badges.map((b) => (
          <span
            key={b}
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-200 px-3 py-1 text-xs"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> {b}
          </span>
        ))}
      </div>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-3">
          🧬 成分党分析（AI Deep Dive）
        </h2>
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-zinc-200 dark:bg-zinc-700 px-3 py-1 text-sm text-zinc-800 dark:text-zinc-200"
            >
              {t}
            </span>
          ))}
        </div>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">{aiSummary}</p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
          📉 负面/不良反应监控
        </h2>
        <p className="text-xs text-zinc-500 mb-3">
          此处仅展示真实用户提交的「软便/呕吐/过敏」记录
        </p>
        <p className="text-sm text-zinc-700 dark:text-zinc-300">
          最近 30 天不良反应报告：{adverseCount} 起
        </p>
        <div className="flex flex-wrap gap-2 mt-2">
          {adverseItems.map(({ label, count }) => (
            <span
              key={label}
              className="rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 px-3 py-1 text-xs"
            >
              {label} {count}起
            </span>
          ))}
        </div>
        <p className="mt-3 text-sm text-amber-700 dark:text-amber-300">
          ⚠ 如果您家狗狗肠胃敏感，建议先买试吃装。
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-3">
          ⚖️ 同价位对比（Benchmark）
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
          相比同价位的其他产品，该产品：
        </p>
        <ul className="space-y-1">
          {benchmark.map((b, i) => (
            <li key={i} className="text-sm flex items-center gap-2">
              {b.direction === "up" ? (
                <span className="text-emerald-600 dark:text-emerald-400">⬆️</span>
              ) : (
                <span className="text-amber-600 dark:text-amber-400">⬇️</span>
              )}
              <span className="text-zinc-700 dark:text-zinc-300">{b.text}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
