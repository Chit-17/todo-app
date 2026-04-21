export default function LoadingSkeleton() {
  return (
    <div className="grid gap-3">
      {Array.from({ length: 4 }).map((_, idx) => (
        <div
          key={idx}
          className="h-24 w-full animate-pulse rounded-xl border border-white/30 bg-white/70 dark:bg-slate-800/70"
        />
      ))}
    </div>
  );
}
