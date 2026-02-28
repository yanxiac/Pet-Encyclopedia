import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">页面不存在</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        您访问的品种、用品或医院可能尚未录入，或链接有误。
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/breed"
          className="inline-flex items-center justify-center rounded-lg border border-zinc-300 dark:border-zinc-600 px-6 py-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
        >
          返回品种列表
        </Link>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700 transition"
        >
          返回首页
        </Link>
      </div>
    </div>
  );
}
