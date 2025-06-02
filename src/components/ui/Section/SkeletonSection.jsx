export const SkeletonSection = () => (
  <section className="animate-pulse space-y-2">
    <div className="h-5 w-32 bg-slate-700 rounded" />
    <ul className="space-y-1">
      <li className="h-4 w-24 bg-slate-600 rounded" />
      <li className="h-4 w-20 bg-slate-600 rounded" />
      <li className="h-4 w-28 bg-slate-600 rounded" />
    </ul>
  </section>
);