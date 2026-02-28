"use client";

/**
 * 品种真相详情页错误态：接口报错、超时等时展示友好文案 + 重试/返回（原型设计 §1.5）
 */
import Link from "next/link";

export default function BreedDetailError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 text-center">
      <p className="text-zinc-600 dark:text-zinc-400 mb-2">
        加载品种信息时出错，请稍后重试。
      </p>
      <p className="text-sm text-zinc-500 dark:text-zinc-500 mb-6">
        {error.message || "网络或服务异常"}
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          type="button"
          onClick={reset}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium"
        >
          重试
        </button>
        <Link
          href="/breed"
          className="px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-sm font-medium"
        >
          返回品种列表
        </Link>
      </div>
    </div>
  );
}
