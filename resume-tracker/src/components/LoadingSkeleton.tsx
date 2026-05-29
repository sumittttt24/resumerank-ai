'use client';

interface LoadingSkeletonProps {
  count?: number;
}

function SkeletonCard() {
  return (
    <div className="relative p-5 rounded-2xl bg-surface-800/50 border border-surface-700/50 overflow-hidden">
      {/* Shimmer overlay */}
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      {/* Top row: rank + name + score */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          {/* Rank badge */}
          <div className="w-8 h-8 rounded-lg bg-surface-700" />
          {/* Name */}
          <div className="h-5 w-36 rounded-md bg-surface-700" />
        </div>
        {/* Score */}
        <div className="h-7 w-14 rounded-md bg-surface-700" />
      </div>

      {/* Score bar */}
      <div className="mb-4">
        <div className="flex justify-between mb-1.5">
          <div className="h-3 w-20 rounded bg-surface-700" />
          <div className="h-3 w-8 rounded bg-surface-700" />
        </div>
        <div className="h-1.5 w-full rounded-full bg-surface-700" />
      </div>

      {/* Matched skills label */}
      <div className="mb-3">
        <div className="h-3 w-24 rounded bg-surface-700 mb-1.5" />
        <div className="flex flex-wrap gap-1.5">
          <div className="h-5 w-16 rounded-full bg-surface-700" />
          <div className="h-5 w-20 rounded-full bg-surface-700" />
          <div className="h-5 w-14 rounded-full bg-surface-700" />
          <div className="h-5 w-18 rounded-full bg-surface-700" />
        </div>
      </div>

      {/* Missing skills label */}
      <div>
        <div className="h-3 w-24 rounded bg-surface-700 mb-1.5" />
        <div className="flex flex-wrap gap-1.5">
          <div className="h-5 w-14 rounded-full bg-surface-700" />
          <div className="h-5 w-18 rounded-full bg-surface-700" />
        </div>
      </div>
    </div>
  );
}

export default function LoadingSkeleton({ count = 6 }: LoadingSkeletonProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
