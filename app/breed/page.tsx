import { BreedListClient } from "./BreedListClient";

export default function BreedListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">品种真相</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-8">
        基于真实持有者反馈的决策雷达、真实开销与劝退指南。
      </p>
      <BreedListClient />
    </div>
  );
}
