import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Sparkles, CheckCircle2, ArrowRight, Play, BookOpen } from 'lucide-react';
import { STUDY_PLANS } from './ExplorePage';
import DifficultyBadge from '../components/ui/DifficultyBadge';

export default function StudyPlanDetailPage() {
  const { id } = useParams();
  const plan = STUDY_PLANS.find((p) => p.id === id) || STUDY_PLANS[0];

  const planModules = [
    {
      title: 'Module 1: Visual Fundamentals & Memory Foundations',
      visualizerTopic: plan.visualizerTopic,
      items: [
        { title: 'Interactive Lab: Understanding Contiguous Space', type: 'visualizer', slug: plan.visualizerTopic, done: true },
        { title: 'Two Sum: Brute Force vs Hash Indexing', type: 'problem', slug: 'two-sum', difficulty: 'Easy', done: true },
        { title: 'Valid Parentheses: LIFO Stack Frame Invariant', type: 'problem', slug: 'valid-parentheses', difficulty: 'Easy', done: true },
      ],
    },
    {
      title: 'Module 2: Pointer Operations & Sliding Windows',
      items: [
        { title: 'Longest Substring Without Repeating Characters', type: 'problem', slug: 'longest-substring-without-repeating-characters', difficulty: 'Medium', done: false },
        { title: '3Sum: Two Pointer Convergence on Sorted Arrays', type: 'problem', slug: '3sum', difficulty: 'Medium', done: false },
      ],
    },
    {
      title: 'Module 3: Advanced Optimization & Memory Tracing',
      items: [
        { title: 'Trapping Rain Water: Two Pointer & Monotonic Stack', type: 'problem', slug: 'trapping-rain-water', difficulty: 'Hard', done: false },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-[#EEEEEE]/60 pb-3 border-b border-slate-200 dark:border-[#76ABAE]/20">
        <Link to="/explore" className="hover:text-[#76ABAE] transition-colors">
          Explore
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-bold text-slate-900 dark:text-[#EEEEEE]">{plan.title}</span>
      </div>

      {/* Plan Header Card */}
      <div className="rounded-3xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 p-6 sm:p-8 shadow-sm">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#76ABAE] mb-2 block">
            {plan.tag} Study Plan
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-[#EEEEEE] mb-2">
            {plan.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-[#EEEEEE]/70 leading-relaxed mb-6">
            {plan.desc}
          </p>

          <div className="flex items-center gap-4 text-xs font-semibold">
            <span className="text-slate-500 dark:text-[#EEEEEE]/60">
              Progress: <strong className="text-[#76ABAE]">{plan.completedProblems} / {plan.totalProblems} Completed</strong>
            </span>
            <div className="w-48 bg-slate-100 dark:bg-[#222831] h-2 rounded-full overflow-hidden">
              <div
                className="bg-[#76ABAE] h-full rounded-full"
                style={{ width: `${(plan.completedProblems / plan.totalProblems) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Modules List */}
      <div className="space-y-4">
        {planModules.map((mod, mi) => (
          <div
            key={mi}
            className="rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 p-5 shadow-sm space-y-3"
          >
            <h3 className="text-sm font-bold text-slate-900 dark:text-[#EEEEEE]">
              {mod.title}
            </h3>

            <div className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {mod.items.map((item, ii) => (
                <div
                  key={ii}
                  className="py-3 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-3">
                    {item.done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 border-slate-300 dark:border-slate-600 shrink-0" />
                    )}
                    <div>
                      {item.type === 'visualizer' ? (
                        <Link
                          to={`/visualizer/${item.slug}`}
                          className="font-bold text-[#76ABAE] hover:underline flex items-center gap-1.5"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{item.title}</span>
                        </Link>
                      ) : (
                        <Link
                          to={`/problems/${item.slug}`}
                          className="font-bold text-slate-900 dark:text-[#EEEEEE] hover:text-[#76ABAE] transition-colors"
                        >
                          {item.title}
                        </Link>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {item.difficulty && <DifficultyBadge difficulty={item.difficulty} />}
                    {item.type === 'visualizer' ? (
                      <Link
                        to={`/visualizer/${item.slug}`}
                        className="px-2.5 py-1 rounded-lg bg-[#76ABAE]/20 text-[#76ABAE] font-bold text-[11px]"
                      >
                        Visual Lab
                      </Link>
                    ) : (
                      <Link
                        to={`/problems/${item.slug}`}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#222831] hover:bg-[#76ABAE] hover:text-[#222831] font-bold text-[11px] transition-colors"
                      >
                        Solve
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
