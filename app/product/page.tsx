import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function ProductListPage() {
  let products: { id: string; slug: string; name: string | null }[] | null = null;
  let errorMessage: string | null = null;

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("products")
      .select("id, slug, name")
      .order("name");
    products = data ?? null;
    if (error) errorMessage = error.message;
  } catch (err) {
    const e = err as Error & { cause?: Error };
    errorMessage = e.cause?.message ?? e.message ?? String(err);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="mb-6">
        <Link
          href="/pitfall"
          className="text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
        >
          ← 返回避坑指南
        </Link>
      </div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">用品避坑</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-8">
        成分分析、不良反应监控与同价位对比，帮你避开毒粮与坑货。
      </p>
      {errorMessage && (
        <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-4 mb-6 text-sm text-amber-800 dark:text-amber-200 space-y-2">
          <p>读取失败：{errorMessage}</p>
          <p className="text-xs opacity-80">
            若为网络错误，请检查：本机能否访问 Supabase（如关闭 VPN/代理后再试）、.env.local 中 NEXT_PUBLIC_SUPABASE_URL 是否正确。
          </p>
        </div>
      )}
      {products?.length ? (
        <ul className="space-y-3">
          {products.map((p) => (
            <li key={p.id}>
              <Link
                href={`/product/${p.slug}`}
                className="block p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-blue-500/50 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition"
              >
                <span className="font-medium text-zinc-900 dark:text-white">{p.name || p.slug}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 p-8 text-center">
          <p className="text-zinc-600 dark:text-zinc-400 mb-4">
            暂无用品数据。请在 Supabase 中创建 <code className="bg-zinc-200 dark:bg-zinc-700 px-1 rounded">products</code> 表并录入数据后，此处将显示列表。
          </p>
          <p className="text-sm text-zinc-500">
            测试时可添加一条记录并访问 <code className="bg-zinc-200 dark:bg-zinc-700 px-1 rounded">/product/[slug]</code>。
          </p>
        </div>
      )}
    </div>
  );
}
