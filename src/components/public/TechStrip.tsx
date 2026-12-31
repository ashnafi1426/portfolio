export function TechStrip({ items }: { items: Array<{ id: string; name: string }> }) {
  if (items.length === 0) return null;
  const repeated = [...items, ...items, ...items];

  return (
    <div className="border-y border-zinc-200 dark:border-zinc-800/80 bg-zinc-50 dark:bg-[#09090b] py-4 overflow-hidden">
      <div className="container-site mb-2">
        <span className="font-mono text-[10px] sm:text-xs tracking-wider uppercase text-zinc-500">
          Core Technologies &amp; Frameworks
        </span>
      </div>
      <div className="relative flex overflow-x-hidden">
        <div className="flex animate-marquee whitespace-nowrap gap-6 items-center py-1">
          {repeated.map((tech, idx) => (
            <div
              key={`${tech.id}-${idx}`}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-zinc-800 dark:text-zinc-300 px-3 py-1.5 rounded-lg bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 shadow-sm shrink-0"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="font-medium">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
