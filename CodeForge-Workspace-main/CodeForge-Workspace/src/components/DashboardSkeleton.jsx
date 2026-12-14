// src/components/DashboardSkeleton.jsx
// Matches the real DashboardPage shell so the layout never "pops in" —
// only the data-dependent content is a pulsing placeholder.

import { SkeletonBox, SkeletonCircle, SkeletonLine } from './Skeleton';

export default function DashboardSkeleton() {
  return (
    <div className="h-screen flex overflow-hidden">
      {/* Workspace Switcher Rail */}
      <div className="hidden md:flex shrink-0 w-[72px] bg-slate-900 dark:bg-[#1a1e25] flex-col items-center py-4 gap-3 border-r border-slate-800 dark:border-[#76ABAE]/10">
        <SkeletonBox className="w-12 h-12 rounded-2xl !bg-slate-700 dark:!bg-[#31363F]" />
        <div className="w-8 border-t border-slate-600 dark:border-[#76ABAE]/20 my-1"></div>
        <SkeletonCircle className="w-12 h-12 !bg-slate-700 dark:!bg-[#31363F]" />
        <SkeletonCircle className="w-12 h-12 !bg-slate-700 dark:!bg-[#31363F]" />
      </div>

      {/* Left Sidebar */}
      <div className="hidden md:flex shrink-0 w-64 bg-blue-600 dark:bg-[#222831] flex-col border-r border-blue-500/50 dark:border-[#76ABAE]/20">
        <div className="p-3 border-b border-blue-500/50 dark:border-[#76ABAE]/20">
          <div className="flex items-center gap-2 p-2">
            <SkeletonCircle className="w-6 h-6 !bg-blue-400/40 dark:!bg-[#76ABAE]/20" />
            <div className="flex-1 space-y-1.5">
              <SkeletonLine className="w-24 !bg-blue-400/40 dark:!bg-[#76ABAE]/20" />
              <SkeletonLine className="w-16 h-2 !bg-blue-400/30 dark:!bg-[#76ABAE]/10" />
            </div>
          </div>
          <SkeletonBox className="w-full h-9 mt-1 rounded-xl !bg-blue-500/30 dark:!bg-[#76ABAE]/10" />
        </div>

        {/* Search bar placeholder */}
        <div className="p-3">
          <SkeletonBox className="w-full h-9 rounded-xl !bg-blue-500/20 dark:!bg-[#76ABAE]/10" />
        </div>

        {/* Channel list placeholder */}
        <div className="flex-1 overflow-hidden px-4 space-y-2.5 pt-2">
          <SkeletonLine className="w-20 !bg-blue-300/30 dark:!bg-[#76ABAE]/10" />
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-2 py-1">
              <SkeletonBox className="w-4 h-4 !bg-blue-400/30 dark:!bg-[#76ABAE]/10" />
              <SkeletonLine className={`h-3 !bg-blue-400/30 dark:!bg-[#76ABAE]/10 ${i % 2 === 0 ? 'w-20' : 'w-28'}`} />
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-white dark:bg-[#31363F] min-w-0">
        {/* Header */}
        <div className="h-16 shrink-0 border-b border-slate-200 dark:border-[#76ABAE]/10 flex items-center justify-between px-5">
          <div className="flex items-center gap-2">
            <SkeletonBox className="w-5 h-5" />
            <SkeletonLine className="w-32" />
          </div>
          <div className="flex items-center gap-2">
            <SkeletonCircle className="w-8 h-8" />
            <SkeletonCircle className="w-8 h-8" />
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-hidden p-6 space-y-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className={`flex gap-3 ${i % 2 === 0 ? 'flex-row-reverse' : ''}`}>
              <SkeletonCircle className="w-9 h-9 shrink-0" />
              <div className={`space-y-2 ${i % 2 === 0 ? 'items-end flex flex-col' : ''}`}>
                <SkeletonLine className="w-24 h-2.5" />
                <SkeletonBox className={`h-10 rounded-2xl ${i % 2 === 0 ? 'w-48' : 'w-64'}`} />
              </div>
            </div>
          ))}
        </div>

        {/* Message input */}
        <div className="shrink-0 p-4 border-t border-slate-200 dark:border-[#76ABAE]/10">
          <SkeletonBox className="w-full h-12 rounded-xl" />
        </div>
      </div>

      {/* Right Sidebar (presence) */}
      <div className="hidden lg:flex shrink-0 w-64 bg-white dark:bg-[#31363F] border-l border-slate-200 dark:border-[#76ABAE]/10 flex-col p-4 space-y-4">
        <SkeletonLine className="w-20" />
        <div className="flex items-center gap-2">
          <SkeletonCircle className="w-8 h-8" />
          <SkeletonLine className="w-24" />
        </div>
        <SkeletonLine className="w-16 mt-2" />
        <div className="flex items-center gap-2 opacity-50">
          <SkeletonCircle className="w-8 h-8" />
          <SkeletonLine className="w-20" />
        </div>
      </div>
    </div>
  );
}