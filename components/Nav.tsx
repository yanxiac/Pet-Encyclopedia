"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const navItems = [
  { href: "/", label: "首页" },
  { href: "/breed", label: "品种真相" },
  { href: "/pitfall", label: "避坑指南" },
  { href: "/guide", label: "养育指南" },
  { href: "/emergency", label: "急救卡" },
  { href: "/wizard", label: "选宠向导" },
  { href: "/dashboard", label: "控制台" },
  { href: "/auth", label: "登录" },
];

export function Nav() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<{ email?: string } | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user: u } }) => setUser(u ?? null));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    await createClient().auth.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <nav className="border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold text-zinc-900 dark:text-white">
          毛孩子助手
        </Link>
        <div className="flex items-center gap-6">
          {navItems
            .filter((item) => (user ? item.href !== "/auth" : true))
            .map((item) => (
              <Link
                key={`${item.href}-${item.label}`}
                href={item.href}
                className={`text-sm ${
                  pathname === item.href
                    ? "text-blue-600 dark:text-blue-400 font-medium"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                }`}
              >
                {item.label}
              </Link>
            ))}
          {user && (
            <span className="text-sm text-zinc-500">
              {user.email}
              <button
                type="button"
                onClick={signOut}
                className="ml-2 text-zinc-400 hover:text-zinc-600"
              >
                退出
              </button>
            </span>
          )}
        </div>
      </div>
    </nav>
  );
}
