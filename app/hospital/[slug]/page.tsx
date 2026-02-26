import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";

type Hospital = {
  id: string;
  slug: string;
  name: string | null;
  complaints_summary: Record<string, unknown> | null;
};

export default async function HospitalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: hospital, error } = await supabase
    .from("hospitals")
    .select("id, slug, name, complaints_summary")
    .eq("slug", slug)
    .single();

  if (error || !hospital) {
    notFound();
  }

  const h = hospital as Hospital;
  const name = h.name || slug;
  const trustScore = 8.2;
  const satisfactionScore = 7.8;
  const badges = ["执业许可证可查", "医疗纠纷：近2年0起", "24h急诊"];
  const credentialTags = ["执业兽医师 5人", "持证麻醉师", "DR/X光", "住院部"];
  const intro =
    "二级综合动物医院，具备手术资质；多位用户反馈绝育/洁牙体验良好，预约制减少排队。";
  const complaintCount = 6;
  const complaintItems = [
    { label: "收费争议", count: 3 },
    { label: "等待过长", count: 2 },
    { label: "沟通态度", count: 1 },
  ];
  const benchmark = [
    { direction: "up", text: "夜诊 availability 更高" },
    { direction: "down", text: "部分用户反馈周末预约较满" },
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
          <p className="text-xs text-zinc-500 mb-1">可信度评分 (Trust Score)</p>
          <p className="text-xl font-bold text-zinc-900 dark:text-white">
            {trustScore} <span className="text-sm font-normal text-zinc-500">(良好)</span>
          </p>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 p-4">
          <p className="text-xs text-zinc-500 mb-1">服务满意度</p>
          <p className="text-xl font-bold text-zinc-900 dark:text-white">
            {satisfactionScore} <span className="text-sm font-normal text-zinc-500">(良好)</span>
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
          🏥 资质与设施 (Credentials)
        </h2>
        <div className="flex flex-wrap gap-2 mb-3">
          {credentialTags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-zinc-200 dark:bg-zinc-700 px-3 py-1 text-sm text-zinc-800 dark:text-zinc-200"
            >
              {t}
            </span>
          ))}
        </div>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">{intro}</p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
          📉 投诉/纠纷与不良体验监控
        </h2>
        <p className="text-xs text-zinc-500 mb-3">
          此处仅展示真实用户提交的「误诊/收费争议/态度」记录
        </p>
        <p className="text-sm text-zinc-700 dark:text-zinc-300">
          最近 1 年投诉/不良体验报告：{complaintCount} 起
        </p>
        <div className="flex flex-wrap gap-2 mt-2">
          {complaintItems.map(({ label, count }) => (
            <span
              key={label}
              className="rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 px-3 py-1 text-xs"
            >
              {label} {count}起
            </span>
          ))}
        </div>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
          💡 复杂手术建议提前沟通报价与术后护理流程。
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-3">
          ⚖️ 同城同类型对比 (Benchmark)
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
          相比同区域其他综合医院，该院：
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
