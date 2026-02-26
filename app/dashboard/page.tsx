import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";

function daysSince(dateStr: string | null): number | null {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  const now = new Date();
  return Math.floor((now.getTime() - d.getTime()) / (24 * 60 * 60 * 1000));
}

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  const user = session?.user;
  if (!user) {
    redirect("/auth?redirect=/dashboard");
  }
  await supabase.from("profiles").upsert({ id: user.id, display_name: user.email ?? "" }, { onConflict: "id" });
  const { data: profile } = await supabase.from("profiles").select("id, display_name").eq("id", user.id).single();
  const { data: pets } = await supabase.from("pets").select("id, name, species, arrival_date").eq("owner_id", user.id).order("created_at", { ascending: false });

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">我的控制台</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-8">
        {profile?.display_name || user.email}，这里是已绑定的毛孩子与到家天数。
      </p>
      {!pets?.length ? (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 p-8 text-center">
          <p className="text-zinc-600 dark:text-zinc-400 mb-4">还没有添加毛孩子</p>
          <Link href="/wizard" className="text-blue-600 hover:text-blue-700 font-medium">
            去选宠向导匹配并保存
          </Link>
        </div>
      ) : (
        <ul className="space-y-4">
          {pets.map((pet) => {
            const days = daysSince(pet.arrival_date);
            return (
              <li
                key={pet.id}
                className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">{pet.name}</h2>
                    <p className="text-sm text-zinc-500">{pet.species}</p>
                  </div>
                  {days !== null && (
                    <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                      到家 {days} 天
                    </span>
                  )}
                </div>
                {days !== null && days <= 100 && (
                  <Link
                    href="/guide/100-days"
                    className="mt-3 inline-block text-sm text-blue-600 hover:text-blue-700"
                  >
                    查看前 100 天时间轴 →
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      )}
      <div className="mt-8">
        <Link href="/wizard" className="text-sm text-zinc-500 hover:text-zinc-700">
          + 再测一次选宠向导
        </Link>
      </div>
    </div>
  );
}
