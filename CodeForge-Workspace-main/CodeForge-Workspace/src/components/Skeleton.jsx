// src/components/Skeleton.jsx
// Reusable skeleton primitives for loading states (replaces spinners).

export const SkeletonBox = ({ className = '' }) => (
  <div className={`animate-pulse bg-slate-200 dark:bg-[#76ABAE]/10 rounded-lg ${className}`} />
);

export const SkeletonCircle = ({ className = '' }) => (
  <div className={`animate-pulse bg-slate-200 dark:bg-[#76ABAE]/10 rounded-full ${className}`} />
);

export const SkeletonLine = ({ className = '' }) => (
  <div className={`animate-pulse bg-slate-200 dark:bg-[#76ABAE]/10 rounded-md h-3 ${className}`} />
);