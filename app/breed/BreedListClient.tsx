"use client";

import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";

type Breed = {
  id: string;
  slug: string;
  name_zh: string | null;
  name_en: string | null;
};

export function BreedListClient() {
  const [breeds, setBreeds] = useState<Breed[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("breeds")
      .select("id, slug, name_zh, name_en")
      .order("name_zh")
      .then(({ data, error: err }) => {
        setLoading(false);
        if (err) {
          setError(err.message);
          return;
        }
        setBreeds(data ?? []);
      });
  }, []);

  if (loading) {
    return (
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 p-8 text-center text-zinc-500">
        加载中…
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-6 text-left">
        <p className="font-medium text-amber-800 dark:text-amber-200 mb-2">读取品种数据失败</p>
        <p className="text-sm text-amber-700 dark:text-amber-300 mb-2 font-mono">{error}</p>
        <p className="text-xs text-zinc-500 mt-3">
          若为表/权限问题：请在 Supabase SQL Editor 中执行{" "}
          <code className="bg-zinc-200 dark:bg-zinc-700 px-1 rounded">
            supabase/migrations/20250228000000_create_breeds.sql
          </code>
          ，并确认 .env.local 的 ANON_KEY 与该项目一致。
        </p>
      </div>
    );
  }

  if (!breeds?.length) {
    return (
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 p-8 text-center">
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">
          暂无品种数据。请在 Supabase 中创建{" "}
          <code className="bg-zinc-200 dark:bg-zinc-700 px-1 rounded">breeds</code> 表并录入数据后，此处将显示列表。
        </p>
        <p className="text-sm text-zinc-500 mb-4">
          测试时可添加一条 slug 为{" "}
          <code className="bg-zinc-200 dark:bg-zinc-700 px-1 rounded">schnauzer</code> 的品种，然后访问：
        </p>
        <Link
          href="/breed/schnauzer"
          className="text-blue-600 dark:text-blue-400 hover:underline"
        >
          /breed/schnauzer
        </Link>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {breeds.map((b) => (
        <li key={b.id}>
          <Link
            href={`/breed/${b.slug}`}
            className="block p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-blue-500/50 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition"
          >
            <span className="font-medium text-zinc-900 dark:text-white">
              {b.name_zh || b.slug}
            </span>
            {b.name_en && (
              <span className="text-zinc-500 ml-2">{` ${b.name_en}`}</span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
