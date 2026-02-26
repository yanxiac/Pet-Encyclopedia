import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function GuidePage() {
  const supabase = await createClient();
  const { data: guides } = await supabase
    .from("survival_guides")
    .select("id, category, title")
    .order("category");

  const prep = guides?.filter((g) => g.category === "prep") ?? [];
  const first100 = guides?.filter((g) => g.category === "first_100") ?? [];
  const pitfall = guides?.filter((g) => g.category === "pitfall") ?? [];

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">养育指南库</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-8">
        接驾准备、前 100 天时间轴与避坑宝典。
      </p>
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">接驾准备</h2>
        <ul className="space-y-2">
          <li>
            <Link href="/guide/prep" className="text-blue-600 hover:text-blue-700 font-medium">
              接驾准备清单（可勾选缓存）
            </Link>
          </li>
          {prep.map((g) => (
            <li key={g.id}>
              <Link href={`/guide/prep#${g.id}`} className="text-zinc-700 dark:text-zinc-300 hover:underline">
                {g.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">前 100 天</h2>
        <ul className="space-y-2">
          <li>
            <Link href="/guide/100-days" className="text-blue-600 hover:text-blue-700 font-medium">
              时间轴：初次体检、疫苗提醒
            </Link>
          </li>
          {first100.map((g) => (
            <li key={g.id}>
              <span className="text-zinc-700 dark:text-zinc-300">{g.title}</span>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">避坑宝典</h2>
        <ul className="space-y-2">
          {pitfall.map((g) => (
            <li key={g.id}>
              <span className="text-zinc-700 dark:text-zinc-300">{g.title}</span>
            </li>
          ))}
          {pitfall.length === 0 && (
            <li className="text-zinc-500">暂无内容</li>
          )}
        </ul>
      </section>
    </div>
  );
}
