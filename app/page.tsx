import Link from "next/link";

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <section className="text-center space-y-8">
        <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white tracking-tight">
          养宠从选对开始
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          选对品种，避开坑——真实主人的真实反馈。选宠推荐、养育指南、用品/医院避坑、急救决策。
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/wizard"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700 transition"
          >
            开始选宠向导
          </Link>
          <Link
            href="/breed"
            className="inline-flex items-center justify-center rounded-lg border border-zinc-300 dark:border-zinc-600 px-6 py-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition"
          >
            浏览品种真相
          </Link>
          <Link
            href="/auth"
            className="inline-flex items-center justify-center rounded-lg border border-zinc-300 dark:border-zinc-600 px-6 py-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition"
          >
            登录 / 注册
          </Link>
        </div>
      </section>
      <section className="mt-16">
        <h2 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-4">快捷入口</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          <Link
            href="/breed"
            className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-blue-500/50 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition text-center"
          >
            <span className="text-lg">🐕</span>
            <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-white">品种真相</p>
          </Link>
          <Link
            href="/pitfall"
            className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-blue-500/50 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition text-center"
          >
            <span className="text-lg">🛡️</span>
            <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-white">避坑指南</p>
          </Link>
          <Link
            href="/guide"
            className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-blue-500/50 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition text-center"
          >
            <span className="text-lg">📖</span>
            <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-white">养育指南</p>
          </Link>
          <Link
            href="/emergency"
            className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-blue-500/50 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition text-center"
          >
            <span className="text-lg">🩹</span>
            <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-white">急救卡</p>
          </Link>
        </div>
      </section>
      <section className="mt-24 grid sm:grid-cols-3 gap-8">
        <Link
          href="/wizard"
          className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-blue-500/50 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition"
        >
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            选宠向导
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            多道测试题，匹配适合你的宠物品种与养育要点。
          </p>
        </Link>
        <Link
          href="/guide"
          className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-blue-500/50 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition"
        >
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            养育指南
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            接驾准备、前 100 天时间轴与避坑宝典。
          </p>
        </Link>
        <Link
          href="/emergency"
          className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-blue-500/50 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition"
        >
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            急救决策
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            按症状选择，跟随决策树得到处置建议。
          </p>
        </Link>
      </section>
    </div>
  );
}
