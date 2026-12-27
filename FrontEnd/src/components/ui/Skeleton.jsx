import React from 'react';

export const Skeleton = ({ className = '' }) => {
  return (
    <div
      className={`animate-pulse bg-slate-200 dark:bg-slate-800/60 rounded-xl ${className}`}
    />
  );
};

export const TableSkeleton = ({ rows = 5 }) => {
  return (
    <div className="w-full space-y-3 p-4">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 py-2 border-b border-slate-200/50 dark:border-slate-800/50">
          <Skeleton className="w-8 h-8 rounded-full" />
          <Skeleton className="w-32 h-4" />
          <Skeleton className="w-20 h-4 ml-auto" />
          <Skeleton className="w-24 h-4" />
        </div>
      ))}
    </div>
  );
};

export const CardSkeleton = () => {
  return (
    <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 rounded-2xl space-y-3">
      <Skeleton className="w-28 h-4" />
      <Skeleton className="w-40 h-8" />
      <Skeleton className="w-full h-12" />
    </div>
  );
};
