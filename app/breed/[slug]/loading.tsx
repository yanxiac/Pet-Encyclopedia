/**
 * 品种真相详情页加载态：与 §1.2 线框结构一致的骨架占位（原型设计 §1.5）
 */
export default function BreedDetailLoading() {
  return (
    <div className="max-w-3xl mx-auto px-4 pb-24 animate-pulse">
      <header className="sticky top-14 z-10 bg-white/90 dark:bg-zinc-900/90 backdrop-blur border-b border-zinc-200 dark:border-zinc-800 -mx-4 px-4 py-3 flex items-center justify-between">
        <div className="h-5 w-12 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-5 flex-1 max-w-[200px] mx-2 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-5 w-10 rounded bg-zinc-200 dark:bg-zinc-700" />
      </header>

      <div className="mt-4 aspect-[21/9] rounded-xl bg-zinc-200 dark:bg-zinc-700" />

      <section className="mt-6 grid grid-cols-3 gap-4 text-center">
        {[1, 2, 3].map((i) => (
          <div key={i} className="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-4">
            <div className="h-8 w-12 mx-auto rounded bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-3 w-16 mx-auto mt-2 rounded bg-zinc-200 dark:bg-zinc-700" />
          </div>
        ))}
      </section>

      <section className="mt-8">
        <div className="h-6 w-3/4 rounded bg-zinc-200 dark:bg-zinc-700 mb-4" />
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="h-4 w-20 rounded bg-zinc-200 dark:bg-zinc-700 shrink-0" />
              <div className="flex-1 h-2 rounded-full bg-zinc-200 dark:bg-zinc-700" />
              <div className="h-4 w-8 rounded bg-zinc-200 dark:bg-zinc-700 shrink-0" />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <div className="h-6 w-2/3 rounded bg-zinc-200 dark:bg-zinc-700 mb-2" />
        <div className="h-4 w-full max-w-sm rounded bg-zinc-200 dark:bg-zinc-700 mb-4" />
        <div className="flex items-end gap-1 h-24">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex-1 flex flex-col items-center">
              <div className="w-full rounded-t bg-zinc-200 dark:bg-zinc-700 min-h-[4px]" style={{ height: `${20 + i * 15}%` }} />
              <div className="h-3 w-10 mt-1 rounded bg-zinc-200 dark:bg-zinc-700" />
            </div>
          ))}
        </div>
        <div className="mt-4 h-4 w-full max-w-md rounded bg-zinc-200 dark:bg-zinc-700" />
      </section>

      <section className="mt-8">
        <div className="h-6 w-1/2 rounded bg-zinc-200 dark:bg-zinc-700 mb-2" />
        <div className="h-4 w-full max-w-sm rounded bg-zinc-200 dark:bg-zinc-700 mb-4" />
        <ul className="space-y-2">
          {[1, 2, 3].map((i) => (
            <li key={i} className="flex justify-between gap-2">
              <div className="h-4 flex-1 rounded bg-zinc-200 dark:bg-zinc-700" />
              <div className="h-4 w-16 rounded bg-zinc-200 dark:bg-zinc-700 shrink-0" />
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <div className="h-6 w-2/5 rounded bg-zinc-200 dark:bg-zinc-700 mb-4" />
        <ul className="space-y-4">
          {[1, 2].map((i) => (
            <li key={i} className="flex gap-3 p-4 rounded-xl border border-zinc-200 dark:border-zinc-700">
              <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-700 shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-24 rounded bg-zinc-200 dark:bg-zinc-700" />
                <div className="h-4 w-full rounded bg-zinc-200 dark:bg-zinc-700" />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="fixed bottom-0 left-0 right-0 max-w-3xl mx-auto px-4 py-3 bg-white/95 dark:bg-zinc-900/95 border-t border-zinc-200 dark:border-zinc-800">
        <div className="w-full h-12 rounded-xl bg-zinc-200 dark:bg-zinc-700" />
      </div>
    </div>
  );
}
