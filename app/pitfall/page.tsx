import Link from "next/link";

export default function PitfallGuidePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">避坑指南</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-8">
        用品成分与不良反应、医院资质与投诉监控，帮你避开毒粮与不靠谱医院。
      </p>
      <div className="grid sm:grid-cols-2 gap-6">
        <Link
          href="/product"
          className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-blue-500/50 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition"
        >
          <span className="text-3xl">🛒</span>
          <h2 className="mt-3 text-lg font-semibold text-zinc-900 dark:text-white">用品避坑</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            狗粮、猫粮等成分分析、不良反应监控与同价位对比。
          </p>
          <span className="mt-3 inline-block text-sm text-blue-600 dark:text-blue-400 font-medium">
            查看用品列表 →
          </span>
        </Link>
        <Link
          href="/hospital"
          className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-blue-500/50 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition"
        >
          <span className="text-3xl">🏥</span>
          <h2 className="mt-3 text-lg font-semibold text-zinc-900 dark:text-white">医院避坑</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            资质与设施、投诉/纠纷监控与同城对比，选靠谱医院。
          </p>
          <span className="mt-3 inline-block text-sm text-blue-600 dark:text-blue-400 font-medium">
            查看医院列表 →
          </span>
        </Link>
      </div>
    </div>
  );
}
