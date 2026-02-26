import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function HospitalListPage() {
  const supabase = await createClient();
  const { data: hospitals } = await supabase
    .from("hospitals")
    .select("id, slug, name")
    .order("name");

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
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">医院避坑</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-8">
        资质与设施、投诉/纠纷监控与同城对比，选靠谱医院。
      </p>
      {hospitals?.length ? (
        <ul className="space-y-3">
          {hospitals.map((h) => (
            <li key={h.id}>
              <Link
                href={`/hospital/${h.slug}`}
                className="block p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-blue-500/50 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition"
              >
                <span className="font-medium text-zinc-900 dark:text-white">{h.name || h.slug}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 p-8 text-center">
          <p className="text-zinc-600 dark:text-zinc-400 mb-4">
            暂无医院数据。请在 Supabase 中创建 <code className="bg-zinc-200 dark:bg-zinc-700 px-1 rounded">hospitals</code> 表并录入数据后，此处将显示列表。
          </p>
          <p className="text-sm text-zinc-500">
            测试时可添加一条记录并访问 <code className="bg-zinc-200 dark:bg-zinc-700 px-1 rounded">/hospital/[slug]</code>。
          </p>
        </div>
      )}
    </div>
  );
}
