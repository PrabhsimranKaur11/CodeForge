import React from 'react';

export default function DifficultyBadge({ difficulty = 'Easy', className = '' }) {
  const norm = String(difficulty).toLowerCase();

  const config = {
    easy: {
      label: 'Easy',
      classes: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20 dark:text-emerald-400 dark:bg-emerald-500/15',
    },
    medium: {
      label: 'Medium',
      classes: 'text-amber-500 bg-amber-500/10 border-amber-500/20 dark:text-amber-400 dark:bg-amber-500/15',
    },
    hard: {
      label: 'Hard',
      classes: 'text-rose-500 bg-rose-500/10 border-rose-500/20 dark:text-rose-400 dark:bg-rose-500/15',
    },
  }[norm] || {
    label: difficulty,
    classes: 'text-slate-500 bg-slate-500/10 border-slate-500/20',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border tracking-wide uppercase text-[10px] ${config.classes} ${className}`}
    >
      {config.label}
    </span>
  );
}
