import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";

type Breed = {
  id: string;
  slug: string;
  name_zh: string | null;
  name_en: string | null;
  cover_image_urls: string[] | null;
};

const RADAR_LABELS: { key: string; label: string }[] = [
  { key: "shedding", label: "掉毛程度" },
  { key: "clinginess", label: "粘人程度" },
  { key: "exercise", label: "运动需求" },
  { key: "barking", label: "吠叫频率" },
  { key: "smell", label: "体味程度" },
];

function RadarBar({ label, value }: { label: string; value: number }) {
  const pct = Math.min(100, Math.max(0, value));
  return (
    <div className="flex items-center gap-3">
      <span className="w-20 text-sm text-zinc-600 dark:text-zinc-400 shrink-0">{label}</span>
      <div className="flex-1 h-2 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-500 dark:bg-blue-400 rounded-full transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs text-zinc-500 w-12 shrink-0">{pct}%</span>
    </div>
  );
}

export default async function BreedPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: breed, error } = await supabase
    .from("breeds")
    .select("id, slug, name_zh, name_en, cover_image_urls")
    .eq("slug", slug)
    .single();

  if (error || !breed) {
    notFound();
  }

  const b = breed as Breed;
  const nameZh = b.name_zh || slug;
  const nameEn = b.name_en || "";
  const coverImages = (b.cover_image_urls as string[] | null) || [];
  const coverUrl = coverImages[0] || null;

  // 占位：后续从 breed_reviews 聚合权重加权得分与样本量
  const recommendationScore = 8.8;
  const ownerScore = 9.2;
  const sampleCount = 2410;
  const radarValues = { shedding: 15, clinginess: 90, exercise: 50, barking: 70, smell: 20 };
  const costBuckets = [
    { label: "500元", pct: 20 },
    { label: "800元", pct: 46 },
    { label: "1500元", pct: 15 },
    { label: "2000+", pct: 10 },
  ];
  const dealBreakers = [
    { text: "耳毛需频繁拔除，否则易患耳螨", rate: 68 },
    { text: "容易变成「管家婆」，看家护院爱叫", rate: 45 },
    { text: "胡子氧化变红，难打理", rate: 30 },
  ];
  const verifiedStories = [
    { name: "豆豆妈", tag: "养宠5年", quote: "非常适合独居女生，它会像男朋友一样保护你，但是..." },
    { name: "老张", tag: "养宠1年", quote: "刚买回家一定要检查耳道，我家这只刚买就..." },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 pb-24">
      <header className="sticky top-14 z-10 bg-white/90 dark:bg-zinc-900/90 backdrop-blur border-b border-zinc-200 dark:border-zinc-800 -mx-4 px-4 py-3 flex items-center justify-between">
        <Link
          href="/"
          className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
        >
          ← 返回
        </Link>
        <h1 className="text-lg font-semibold text-zinc-900 dark:text-white truncate flex-1 text-center mx-2">
          {nameZh} {nameEn && `(${nameEn})`}
        </h1>
        <button
          type="button"
          className="text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
          aria-label="分享"
        >
          分享
        </button>
      </header>

      {coverUrl && (
        <div className="mt-4 aspect-[21/9] rounded-xl overflow-hidden bg-zinc-200 dark:bg-zinc-700">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={coverUrl} alt="" className="w-full h-full object-cover" />
        </div>
      )}
      {!coverUrl && (
        <div className="mt-4 aspect-[21/9] rounded-xl bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-zinc-500 text-sm">
          头图（UGC 审核池）
        </div>
      )}

      <section className="mt-6 grid grid-cols-3 gap-4 text-center">
        <div className="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-4">
          <p className="text-2xl font-bold text-zinc-900 dark:text-white">{recommendationScore}</p>
          <p className="text-xs text-zinc-500 mt-1">综合推荐指数</p>
        </div>
        <div className="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-4">
          <p className="text-2xl font-bold text-zinc-900 dark:text-white">{ownerScore}</p>
          <p className="text-xs text-zinc-500 mt-1">真实持有者评分</p>
        </div>
        <div className="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-4">
          <p className="text-2xl font-bold text-zinc-900 dark:text-white">{sampleCount.toLocaleString()} 人</p>
          <p className="text-xs text-zinc-500 mt-1">样本量</p>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
          💡 决策雷达（基于{sampleCount.toLocaleString()}位主人的真实反馈）
        </h2>
        <div className="space-y-3">
          {RADAR_LABELS.map(({ key, label }) => (
            <RadarBar
              key={key}
              label={label}
              value={(radarValues as Record<string, number>)[key] ?? 50}
            />
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
          💰 真实开销（The Real Cost）
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
          养一只{nameZh}，每月到底要花多少钱？
        </p>
        <div className="flex items-end gap-1 h-24">
          {costBuckets.map(({ label, pct }) => (
            <div key={label} className="flex-1 flex flex-col items-center">
              <div
                className="w-full bg-blue-500/80 dark:bg-blue-400/80 rounded-t min-h-[4px]"
                style={{ height: `${pct}%` }}
              />
              <span className="text-xs text-zinc-500 mt-1">{label}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
          AI 结论：80% 的用户月均开销在 ¥600–1000 之间。主要开销项：美容护理（¥200/次）、处方粮。
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
          ⚠️ 劝退指南（The Deal Breakers）
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
          如果你不能接受以下几点，请不要养！
        </p>
        <ul className="space-y-2">
          {dealBreakers.map((item, i) => (
            <li key={i} className="flex justify-between gap-2 text-sm">
              <span className="text-zinc-800 dark:text-zinc-200">{item.text}</span>
              <span className="text-zinc-500 shrink-0">提及率 {item.rate}%</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
          💬 认证官经验（Verified Stories）
        </h2>
        <ul className="space-y-4">
          {verifiedStories.map((s, i) => (
            <li
              key={i}
              className="flex gap-3 p-4 rounded-xl border border-zinc-200 dark:border-zinc-700"
            >
              <div className="w-10 h-10 rounded-full bg-zinc-300 dark:bg-zinc-600 shrink-0" />
              <div>
                <p className="font-medium text-zinc-900 dark:text-white text-sm">
                  {s.name} <span className="text-zinc-500 font-normal">({s.tag})</span>
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">"{s.quote}"</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="fixed bottom-0 left-0 right-0 max-w-3xl mx-auto px-4 py-3 bg-white/95 dark:bg-zinc-900/95 border-t border-zinc-200 dark:border-zinc-800">
        <button
          type="button"
          className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm"
        >
          向认证官提问（需消耗积分）
        </button>
      </div>
    </div>
  );
}
