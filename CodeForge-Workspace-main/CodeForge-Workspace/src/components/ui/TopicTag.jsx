import React from 'react';

export default function TopicTag({ topic, onClick, active = false, className = '' }) {
  const Component = onClick ? 'button' : 'span';

  return (
    <Component
      onClick={onClick}
      className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
        active
          ? 'bg-[#76ABAE] text-[#222831] font-bold shadow-sm'
          : 'bg-slate-200/70 dark:bg-[#31363F] text-slate-700 dark:text-[#EEEEEE]/80 border border-slate-300/50 dark:border-[#76ABAE]/20 hover:border-[#76ABAE]/50'
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {topic}
    </Component>
  );
}
