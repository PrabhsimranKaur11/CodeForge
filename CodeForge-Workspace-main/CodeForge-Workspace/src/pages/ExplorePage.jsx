import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Sparkles, BookOpen, Layers, CheckCircle2, ArrowRight } from 'lucide-react';

export const STUDY_PLANS = [
  {
    id: 'arrays-strings',
    title: 'Arrays & Strings Mastery',
    desc: 'Master two pointers, prefix sums, and sliding window techniques on contiguous data.',
    totalProblems: 25,
    completedProblems: 8,
    visualizerTopic: 'arrays',
    difficulty: { easy: 10, medium: 12, hard: 3 },
    tag: 'Core Foundational'
  },
  {
    id: 'data-structures-deep-dive',
    title: 'Data Structures Deep Dive',
    desc: 'Linked lists, stacks, queues, hash maps, and heap priority queues with pointer insight.',
    totalProblems: 30,
    completedProblems: 12,
    visualizerTopic: 'linked-list',
    difficulty: { easy: 8, medium: 18, hard: 4 },
    tag: 'Intermediate'
  },
  {
    id: 'algorithms-core',
    title: 'Algorithms Core: Sorting & Search',
    desc: 'Logarithmic binary search, merge sort, quick sort, and partition mechanics.',
    totalProblems: 20,
    completedProblems: 14,
    visualizerTopic: 'binary-search',
    difficulty: { easy: 6, medium: 11, hard: 3 },
    tag: 'Essential'
  },
  {
    id: 'trees-bst',
    title: 'Trees & Binary Search Trees',
    desc: 'Tree traversals, binary search invariant, LCA, depth calculation, and balancing.',
    totalProblems: 22,
    completedProblems: 5,
    visualizerTopic: 'binary-search-tree',
    difficulty: { easy: 5, medium: 14, hard: 3 },
    tag: 'Hierarchies'
  },
  {
    id: 'graphs-mastery',
    title: 'Graphs: BFS, DFS & Shortest Path',
    desc: 'Topological sort, connected components, cycle detection, and Dijkstra algorithms.',
    totalProblems: 24,
    completedProblems: 4,
    visualizerTopic: 'graph',
    difficulty: { easy: 3, medium: 15, hard: 6 },
    tag: 'Advanced'
  },
  {
    id: 'dynamic-programming',
    title: 'Dynamic Programming Patterns',
    desc: 'State memoization, bottom-up table formulation, 0/1 Knapsack, and LCS.',
    totalProblems: 35,
    completedProblems: 6,
    visualizerTopic: 'dynamic-programming',
    difficulty: { easy: 4, medium: 22, hard: 9 },
    tag: 'Hard Patterns'
  },
  {
    id: 'interview-prep-top-50',
    title: 'Top 50 Interview Essentials',
    desc: 'The most commonly requested technical interview questions across top tech companies.',
    totalProblems: 50,
    completedProblems: 18,
    visualizerTopic: 'recursion',
    difficulty: { easy: 12, medium: 30, hard: 8 },
    tag: 'Interview Prep'
  },
];

export default function ExplorePage() {
  return (
    <div className="space-y-6">


      {/* Grid of Study Plans */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {STUDY_PLANS.map((plan) => {
          const progressPercent = Math.round((plan.completedProblems / plan.totalProblems) * 100);
          return (
            <div
              key={plan.id}
              className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 hover:border-[#76ABAE]/50 p-5 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
            >

              <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#76ABAE]/15 text-[#76ABAE] uppercase tracking-wider">
                      {plan.tag}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-500 dark:text-[#EEEEEE]/60">
                      {progressPercent}%
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-[#EEEEEE] mb-1">
                    {plan.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-[#EEEEEE]/70 line-clamp-2 mb-4 leading-relaxed">
                    {plan.desc}
                  </p>

                  {/* Progress bar */}
                  <div className="w-full bg-slate-100 dark:bg-[#222831] h-1.5 rounded-full mb-4 overflow-hidden">
                    <div
                      className="bg-[#76ABAE] h-full rounded-full transition-all duration-500"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-[#EEEEEE]/60 mb-4">
                    <span>
                      Problems:{' '}
                      <strong className="text-slate-800 dark:text-[#EEEEEE]">
                        {plan.completedProblems} / {plan.totalProblems}
                      </strong>
                    </span>
                    <div className="flex gap-1 text-[10px] font-mono font-bold">
                      <span className="text-emerald-500">{plan.difficulty.easy}E</span>
                      <span className="text-amber-500">{plan.difficulty.medium}M</span>
                      <span className="text-rose-500">{plan.difficulty.hard}H</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-700/50 flex items-center justify-between">
                  {plan.visualizerTopic && (
                    <Link
                      to={`/visualizer/${plan.visualizerTopic}`}
                      className="text-xs font-bold text-[#76ABAE] hover:underline flex items-center gap-1"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Visual Lab</span>
                    </Link>
                  )}
                  <Link
                    to={`/study-plan/${plan.id}`}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-[#222831] hover:bg-[#76ABAE] hover:text-[#222831] text-xs font-bold transition-all flex items-center gap-1"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
