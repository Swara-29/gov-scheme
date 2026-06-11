const LoadingSkeleton = ({ rows = 3 }) => (
  <div className="space-y-4 animate-pulse">
    {Array.from({ length: rows }).map((_, i) => (
      <div
        key={i}
        className="h-24 rounded-xl bg-slate-200 dark:bg-slate-700"
      />
    ))}
  </div>
);

export default LoadingSkeleton;
