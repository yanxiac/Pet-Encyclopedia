import { createClient } from "@/lib/supabase/server";

const TIMELINE_PLACEHOLDER = [
  { week: "第 1 周", title: "到家适应", desc: "静养、观察食欲与排便，避免强刺激。" },
  { week: "第 2 周", title: "首次体检", desc: "建议做基础体检与驱虫。" },
  { week: "第 4–8 周", title: "疫苗第一针", desc: "按医生建议接种第一针疫苗。" },
  { week: "第 8–12 周", title: "疫苗第二、三针", desc: "完成疫苗程序，可开始社会化（接触人/环境）。" },
  { week: "第 12 周+", title: "抗体检测与绝育咨询", desc: "可做抗体检测，并与医生讨论绝育时间。" },
];

export default async function HundredDaysPage() {
  const supabase = await createClient();
  const { data: guides } = await supabase
    .from("survival_guides")
    .select("id, title, content_md")
    .eq("category", "first_100")
    .order("created_at");

  const items = guides?.length
    ? guides.map((g, i) => ({
        week: `节点 ${i + 1}`,
        title: g.title,
        desc: g.content_md || "",
      }))
    : TIMELINE_PLACEHOLDER;

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">前 100 天时间轴</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-8">
        初次体检、打疫苗提醒与关键节点。
      </p>
      <div className="relative pl-6 border-l-2 border-zinc-200 dark:border-zinc-700 space-y-8">
        {items.map((item, i) => (
          <div key={i} className="relative -left-6">
            <div className="absolute left-0 w-3 h-3 rounded-full bg-blue-500 -translate-x-[7px] mt-1.5" />
            <div className="pl-4">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">{item.week}</p>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mt-0.5">{item.title}</h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
