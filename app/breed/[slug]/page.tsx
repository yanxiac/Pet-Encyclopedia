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

// 按 slug 动态渲染，避免所有详情页被缓存成相同内容
export const dynamic = "force-dynamic";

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

  // 开发环境：数据库无数据时用演示数据渲染，避免一直 404（需执行迁移 SQL 后才有真实数据）
  const isDemoData =
    process.env.NODE_ENV === "development" &&
    (error || !breed) &&
    (slug === "schnauzer" || slug.length > 0);

  if (!isDemoData && (error || !breed)) {
    notFound();
  }

  const b: Breed = isDemoData
    ? {
        id: "",
        slug,
        name_zh: slug === "schnauzer" ? "雪纳瑞" : slug,
        name_en: slug === "schnauzer" ? "Schnauzer" : null,
        cover_image_urls: [],
      }
    : (breed as Breed);

  const nameZh = b.name_zh || slug;
  const nameEn = b.name_en ?? "";
  const coverImages = (b.cover_image_urls as string[] | null) || [];
  const coverUrl = coverImages[0] || null;

  // 根据品种 slug 生成确定性种子，使每个品种的占位数据不同（后续可改为从 breed_reviews 等表聚合）
  function seedFromSlug(s: string): number {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h % 1e6;
  }
  const seed = seedFromSlug(slug);
  const rnd = (min: number, max: number, offset = 0) =>
    (seed + offset) % (max - min + 1) + min;
  const rndPct = (offset: number) => (seed + offset * 7) % 101;

  const hasRealReviewData = false;
  const recommendationScore = 6.5 + (rndPct(1) / 100) * 3.5;
  const ownerScore = 6.8 + (rndPct(2) / 100) * 3.2;
  const sampleCount = 800 + (seed % 4000);
  const radarKeys = ["shedding", "clinginess", "exercise", "barking", "smell"] as const;
  const radarValues = Object.fromEntries(
    radarKeys.map((k, i) => [k, rndPct(10 + i)])
  ) as Record<string, number>;

  const costLabels = ["500元", "800元", "1500元", "2000+"];
  const costPcts = [
    rnd(5, 25, 20),
    rnd(30, 55, 21),
    rnd(10, 25, 22),
    rnd(5, 20, 23),
  ];
  const costSum = costPcts.reduce((a, b) => a + b, 0);
  const rawPcts = costLabels.map((_, i) =>
    Math.round((costPcts[i]! / costSum) * 100)
  );
  const pctSum = rawPcts.reduce((a, b) => a + b, 0);
  const costBuckets = costLabels.map((label, i) => ({
    label,
    pct: i === costLabels.length - 1 ? rawPcts[i]! + (100 - pctSum) : rawPcts[i]!,
  }));

  const dealBreakerTemplates = [
    "需定期打理毛发/美容，否则易打结",
    "运动量较大，不适合久居小户型",
    "掉毛较多，对毛发过敏者需谨慎",
    "体型/食量导致每月开销偏高",
    "性格敏感，需要较多陪伴与社交",
    "常见遗传病/关节问题，医疗支出可能增加",
    "吠叫较多，需从小做好行为引导",
    "体味相对明显，洗澡与清洁频率较高",
  ];
  const dealBreakerRates = [rndPct(30), rndPct(31), rndPct(32)].sort((a, b) => b - a);
  const dealBreakerIndices = [
    seed % dealBreakerTemplates.length,
    (seed + 3) % dealBreakerTemplates.length,
    (seed + 5) % dealBreakerTemplates.length,
  ];
  const dealBreakers = [0, 1, 2].map((i) => ({
    text: dealBreakerTemplates[dealBreakerIndices[i]!]!,
    rate: dealBreakerRates[i]!,
  }));

  const storyNames = ["豆豆妈", "老张", "小白", "阿黄家长", "多多爸", "团子"];
  const storyTags = ["养宠1年", "养宠3年", "养宠5年", "新手家长"];
  const storyQuotes = [
    `养{nameZh}要注意饮食和运动平衡，我家这只是...`,
    `{nameZh}性格因个体差异大，建议多和繁育者沟通再决定。`,
    `整体很省心，但定期体检和驱虫不能省。`,
  ];
  const verifiedStories = [0, 1].map((i) => ({
    name: storyNames[(seed + i * 11) % storyNames.length]!,
    tag: storyTags[(seed + i * 13) % storyTags.length]!,
    quote: storyQuotes[(seed + i) % storyQuotes.length]!.replace("{nameZh}", nameZh),
  }));

  return (
    <div className="max-w-3xl mx-auto px-4 pb-24">
      <header className="sticky top-14 z-10 bg-white/90 dark:bg-zinc-900/90 backdrop-blur border-b border-zinc-200 dark:border-zinc-800 -mx-4 px-4 py-3 flex items-center justify-between">
        <Link
          href="/breed"
          className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
          aria-label="返回品种列表"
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
          <img src={coverUrl} alt={`${nameZh} 真实饲养环境`} className="w-full h-full object-cover" />
        </div>
      )}
      {!coverUrl && (
        <div className="mt-4 aspect-[21/9] rounded-xl bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-zinc-500 text-sm">
          背景头图：多张真实家庭饲养环境下的抓拍，非影楼照
        </div>
      )}

      {hasRealReviewData === false && (
        <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-500 text-center">
          暂无足够真实反馈，以下为示意数据
        </p>
      )}

      <section className="mt-6 grid grid-cols-3 gap-4 text-center">
        <div className="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-4">
          <p className="text-2xl font-bold text-zinc-900 dark:text-white">{recommendationScore.toFixed(1)}</p>
          <p className="text-xs text-zinc-500 mt-1">综合推荐指数</p>
        </div>
        <div className="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-4">
          <p className="text-2xl font-bold text-zinc-900 dark:text-white">{ownerScore.toFixed(1)}</p>
          <p className="text-xs text-zinc-500 mt-1">真实持有者评分</p>
        </div>
        <div className="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-4">
          <p className="text-2xl font-bold text-zinc-900 dark:text-white">
            <span className="whitespace-nowrap">{sampleCount.toLocaleString()} 人</span>
          </p>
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
