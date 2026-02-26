import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

type Breed = {
  id: string;
  slug: string;
  name_zh: string | null;
  name_en: string | null;
};

export default async function BreedListPage() {
  const supabase = await createClient();
  const { data: breeds } = await supabase
    .from("breeds")
    .select("id, slug, name_zh, name_en")
    .order("name_zh");

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">品种真相</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-8">
        基于真实持有者反馈的决策雷达、真实开销与劝退指南。
      </p>
      {breeds?.length ? (
        <ul className="space-y-3">
          {breeds.map((b) => (
            <li key={b.id}>
              <Link
                href={`/breed/${b.slug}`}
                className="block p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-blue-500/50 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition"
              >
                <span className="font-medium text-zinc-900 dark:text-white">
                  {(b as Breed).name_zh || b.slug}
                </span>
                {(b as Breed).name_en && (
                  <span className="text-zinc-500 ml-2">{(b as Breed).name_en}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 p-8 text-center">
          <p className="text-zinc-600 dark:text-zinc-400 mb-4">
            暂无品种数据。请在 Supabase 中创建 <code className="bg-zinc-200 dark:bg-zinc-700 px-1 rounded">breeds</code> 表并录入数据后，此处将显示列表。
          </p>
          <p className="text-sm text-zinc-500 mb-4">
            测试时可添加一条 slug 为 <code className="bg-zinc-200 dark:bg-zinc-700 px-1 rounded">schnauzer</code> 的品种，然后访问：
          </p>
          <Link
            href="/breed/schnauzer"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            /breed/schnauzer
          </Link>
        </div>
      )}
    </div>
  );
}
