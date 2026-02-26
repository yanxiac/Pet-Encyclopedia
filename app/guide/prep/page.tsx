import { createClient } from "@/lib/supabase/server";
import { PrepChecklist } from "./PrepChecklist";

const PREP_STORAGE_KEY = "pet-prep-checklist";

export default async function PrepPage() {
  const supabase = await createClient();
  const { data: guides } = await supabase
    .from("survival_guides")
    .select("id, title, content_md")
    .eq("category", "prep")
    .order("created_at");

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">接驾准备清单</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-8 text-sm">
        勾选状态会保存在浏览器本地，下次打开仍会保留。
      </p>
      <PrepChecklist storageKey={PREP_STORAGE_KEY} />
      {guides?.map((g) => (
        <article key={g.id} id={g.id} className="mt-10 prose dark:prose-invert max-w-none">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">{g.title}</h2>
          <div className="text-zinc-600 dark:text-zinc-400 whitespace-pre-wrap text-sm mt-2">
            {g.content_md || "（暂无正文）"}
          </div>
        </article>
      ))}
    </div>
  );
}
