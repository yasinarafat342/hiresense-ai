export default function SkeletonCard() {
  return (
    <div className="card animate-pulse">
      <div className="w-full h-40 bg-slate-200" />
      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="h-3 w-16 bg-slate-200 rounded" />
        <div className="h-4 w-3/4 bg-slate-200 rounded" />
        <div className="h-3 w-full bg-slate-200 rounded" />
        <div className="h-3 w-5/6 bg-slate-200 rounded" />
        <div className="h-9 w-full bg-slate-200 rounded-card mt-auto" />
      </div>
    </div>
  );
}
