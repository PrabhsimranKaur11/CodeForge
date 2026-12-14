import React from 'react';
import { Link } from 'react-router-dom';
import {
  Flame,
  CheckCircle2,
  Trophy,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Brain,
  Code2,
  Calendar,
  ExternalLink,
  ChevronRight,
  User,
  Edit3
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import DifficultyBadge from '../components/ui/DifficultyBadge';
import TopicTag from '../components/ui/TopicTag';

export default function DashboardPage() {
  const { currentUser, streak } = useTheme();

  const solvedList = (() => {
    try {
      return JSON.parse(localStorage.getItem('codeforge_solved') || '[]');
    } catch {
      return [];
    }
  })();

  const userSubmissions = (() => {
    try {
      return JSON.parse(localStorage.getItem('codeforge_submissions') || '[]');
    } catch {
      return [];
    }
  })();

  // A user is new if they haven't solved any problems yet
  const isBrandNew = (currentUser?.solvedCount ?? 0) === 0 && solvedList.length === 0;

  // Dynamic dashboard statistics
  const stats = {
    solvedCount: currentUser?.solvedCount ?? (isBrandNew ? 0 : 42),
    totalProblems: 500,
    streak: streak || (isBrandNew ? 1 : 0),
    contestRating: currentUser?.contestRating ?? 1500,
    ranking: currentUser?.globalRank || (isBrandNew ? 'Unranked' : 'Top 12%'),
    easySolved: isBrandNew ? 0 : 24,
    totalEasy: 180,
    mediumSolved: isBrandNew ? 0 : 15,
    totalMedium: 240,
    hardSolved: isBrandNew ? 0 : 3,
    totalHard: 80,
  };

  const recommendedProblems = [
    { id: 1, title: 'Two Sum', slug: 'two-sum', difficulty: 'Easy', topic: 'Arrays & Hashing', acceptance: '51.2%' },
    { id: 3, title: 'Longest Substring Without Repeating Characters', slug: 'longest-substring-without-repeating-characters', difficulty: 'Medium', topic: 'Sliding Window', acceptance: '34.8%' },
    { id: 10, title: 'Trapping Rain Water', slug: 'trapping-rain-water', difficulty: 'Hard', topic: 'Two Pointers', acceptance: '28.4%' },
  ];

  const defaultRecentSubmissions = [
    { title: 'Valid Parentheses', verdict: 'Accepted', runtime: '48 ms', memory: '42.1 MB', language: 'JavaScript', time: '2 hours ago' },
    { title: 'Binary Search', verdict: 'Accepted', runtime: '52 ms', memory: '44.3 MB', language: 'Python', time: '1 day ago' },
    { title: 'Merge Sorted Array', verdict: 'Wrong Answer', runtime: '61 ms', memory: '41.8 MB', language: 'JavaScript', time: '2 days ago' },
  ];

  const recentSubmissions = userSubmissions.length > 0 ? userSubmissions.slice(0, 5) : defaultRecentSubmissions;

  const activeStudyPlan = {
    id: 'data-structures-core',
    title: 'Data Structures & Algorithms Core',
    progress: isBrandNew ? 0 : 35,
    completed: isBrandNew ? 0 : 7,
    total: 20,
    nextLesson: 'Linked List Reversal',
    nextVisualizer: 'linked-list',
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-[#1C2026] to-[#222831] border border-[#76ABAE]/20 p-6 sm:p-8 text-white shadow-xl">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-[#76ABAE]/10 to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
            {isBrandNew
              ? `Welcome to CodeForge, ${currentUser?.fullName || 'Engineer'}`
              : `Welcome back, ${currentUser?.fullName || 'Engineer'}`}
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            {isBrandNew ? (
              <>
                Welcome to your interactive coding studio! Start forging your machine intuition with today&apos;s algorithm visualizers and problem challenges.
              </>
            ) : (
              <>
                You&apos;re currently on a <strong className="text-amber-400">{stats.streak}-day solve streak</strong>. Keep forging your machine intuition with today&apos;s visualizer and problem challenges.
              </>
            )}
          </p>

          <div className="flex flex-wrap gap-3 mt-5">
            <Link
              to="/problems"
              className="px-4 py-2 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-bold text-xs flex items-center gap-1.5 shadow-md transition-all"
            >
              <span>{isBrandNew ? 'Start Solving' : 'Continue Solving'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/visualizer"
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-xs flex items-center gap-1.5 transition-all"
            >
              <span>Explore Visualizer Lab</span>
            </Link>
            <Link
              to="/profile?edit=true"
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs flex items-center gap-1.5 transition-all"
            >
              <Edit3 className="w-4 h-4 text-[#76ABAE]" />
              <span>Edit Profile Details</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Solved Problems */}
        <div className="relative overflow-hidden p-5 rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm">
          <div className="relative z-10">
            <div className="flex items-center justify-between text-slate-500 dark:text-[#EEEEEE]/50 text-xs font-semibold mb-2">
              <span>Problems Solved</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-[#EEEEEE]">
                {stats.solvedCount}
              </span>
              <span className="text-xs text-slate-400">/ {stats.totalProblems}</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-[#222831] h-1.5 rounded-full mt-3 overflow-hidden">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${(stats.solvedCount / stats.totalProblems) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Current Streak */}
        <div className="relative overflow-hidden p-5 rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm">
          <div className="relative z-10">
            <div className="flex items-center justify-between text-slate-500 dark:text-[#EEEEEE]/50 text-xs font-semibold mb-2">
              <span>Active Streak</span>
              <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-[#EEEEEE]">
                {stats.streak}
              </span>
              <span className="text-xs font-bold text-amber-500">Days</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-2">Solve 1 problem today to keep streak active</p>
          </div>
        </div>

        {/* Contest Rating */}
        <div className="relative overflow-hidden p-5 rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm">
          <div className="relative z-10">
            <div className="flex items-center justify-between text-slate-500 dark:text-[#EEEEEE]/50 text-xs font-semibold mb-2">
              <span>Contest Rating</span>
              <Trophy className="w-4 h-4 text-amber-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-[#EEEEEE]">
                {stats.contestRating}
              </span>
              <span className="text-xs font-bold text-emerald-500">+28 pts</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-2">{stats.ranking} percentile globally</p>
          </div>
        </div>

        {/* Visualizer Completed */}
        <div className="relative overflow-hidden p-5 rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm">
          <div className="relative z-10">
            <div className="flex items-center justify-between text-slate-500 dark:text-[#EEEEEE]/50 text-xs font-semibold mb-2">
              <span>Visualizer Lab</span>
              <Brain className="w-4 h-4 text-[#76ABAE]" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-[#EEEEEE]">
                4 / 10
              </span>
              <span className="text-xs text-slate-400">Topics</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-[#222831] h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-[#76ABAE] h-full rounded-full w-[40%]" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Breakdown + Active Plan + Recommended */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 Cols): Recommended Problems & Recent Submissions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recommended Next Problems */}
          <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 p-5 shadow-sm">
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-[#EEEEEE]">
                  Recommended For You
                </h2>
                <p className="text-xs text-slate-500 dark:text-[#EEEEEE]/50">
                  Targeted problems based on your recent activity
                </p>
              </div>
              <Link
                to="/problems"
                className="text-xs font-bold text-[#76ABAE] hover:underline flex items-center gap-1"
              >
                <span>All Problems</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {recommendedProblems.map((prob) => (
                <div
                  key={prob.slug}
                  className="py-3 flex items-center justify-between gap-4 hover:bg-slate-50/50 dark:hover:bg-[#222831]/30 px-2 rounded-xl transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xs font-mono font-bold text-slate-400 w-6">
                      {prob.id}.
                    </span>
                    <div className="min-w-0">
                      <Link
                        to={`/problems/${prob.slug}`}
                        className="text-sm font-bold text-slate-900 dark:text-[#EEEEEE] hover:text-[#76ABAE] truncate block"
                      >
                        {prob.title}
                      </Link>
                      <span className="text-xs text-slate-400">{prob.topic}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <DifficultyBadge difficulty={prob.difficulty} />
                    <Link
                      to={`/problems/${prob.slug}`}
                      className="p-1.5 rounded-lg border border-slate-200 dark:border-[#76ABAE]/30 hover:bg-[#76ABAE] hover:text-[#222831] hover:border-transparent transition-all"
                      title="Solve problem"
                    >
                      <Code2 className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

          {/* Recent Submissions */}
          <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 p-5 shadow-sm">
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-slate-900 dark:text-[#EEEEEE]">
                  Recent Submissions
                </h2>
                <span className="text-xs text-slate-400">Past 7 days</span>
              </div>

              <div className="space-y-2.5">
                {isBrandNew && userSubmissions.length === 0 ? (
                  <div className="py-8 text-center text-slate-400 text-xs">
                    <Code2 className="w-8 h-8 mx-auto mb-2 text-[#76ABAE]/50" />
                    <p className="font-semibold text-slate-700 dark:text-slate-300">No submissions yet</p>
                    <p className="text-[11px] mt-0.5 text-slate-400">Solve your first challenge to see your submission history here.</p>
                  </div>
                ) : (
                  recentSubmissions.map((sub, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-[#222831]/60 border border-slate-200/60 dark:border-slate-700/40 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-slate-900 dark:text-[#EEEEEE] truncate">
                          {sub.title}
                        </p>
                        <div className="flex items-center gap-2 text-slate-400 text-[11px] mt-0.5">
                          <span>{sub.language}</span>
                          <span>•</span>
                          <span>{sub.runtime}</span>
                          <span>•</span>
                          <span>{sub.memory}</span>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span
                          className={`font-bold inline-block px-2 py-0.5 rounded text-[10px] ${
                            sub.verdict === 'Accepted'
                              ? 'bg-emerald-500/10 text-emerald-500'
                              : 'bg-rose-500/10 text-rose-500'
                          }`}
                        >
                          {sub.verdict}
                        </span>
                        <p className="text-[10px] text-slate-400 mt-1">{sub.time}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (1 Col): Difficulty Breakdown & Visualizer Continue */}
        <div className="space-y-6">
          {/* Difficulty Breakdown Ring Card */}
          <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 p-5 shadow-sm">
            <div className="relative z-10">
              <h2 className="text-base font-bold text-slate-900 dark:text-[#EEEEEE] mb-4">
                Difficulty Progress
              </h2>

              <div className="space-y-3.5">
                {/* Easy */}
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-emerald-500">Easy</span>
                    <span className="text-slate-500 dark:text-[#EEEEEE]/60 font-mono">
                      {stats.easySolved} / {stats.totalEasy}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-[#222831] overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full"
                      style={{ width: `${(stats.easySolved / stats.totalEasy) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Medium */}
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-amber-500">Medium</span>
                    <span className="text-slate-500 dark:text-[#EEEEEE]/60 font-mono">
                      {stats.mediumSolved} / {stats.totalMedium}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-[#222831] overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full"
                      style={{ width: `${(stats.mediumSolved / stats.totalMedium) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Hard */}
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-rose-500">Hard</span>
                    <span className="text-slate-500 dark:text-[#EEEEEE]/60 font-mono">
                      {stats.hardSolved} / {stats.totalHard}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-[#222831] overflow-hidden">
                    <div
                      className="h-full bg-rose-500 rounded-full"
                      style={{ width: `${(stats.hardSolved / stats.totalHard) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Continue Learning Visualizer Card */}
          <div className="rounded-2xl bg-gradient-to-br from-[#76ABAE]/15 via-transparent to-[#9ECDD0]/10 border border-[#76ABAE]/30 p-5 shadow-sm relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-2 text-xs font-bold text-[#76ABAE] uppercase tracking-wider mb-2">
                <Brain className="w-4 h-4" />
                <span>Continue Learning Lab</span>
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-[#EEEEEE] mb-1">
                {activeStudyPlan.nextLesson}
              </h3>
              <p className="text-xs text-slate-500 dark:text-[#EEEEEE]/60 mb-4">
                Watch pointer updates and memory reallocations inside the interactive computer canvas.
              </p>

              <Link
                to={`/visualizer/${activeStudyPlan.nextVisualizer}`}
                className="w-full py-2.5 px-4 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <span>Launch Memory Lab</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Weekly Contests Promo */}
          <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 p-5 shadow-sm">
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-500">
                  Weekly Contest 108
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 font-bold">
                  Upcoming
                </span>
              </div>
              <p className="text-sm font-bold text-slate-900 dark:text-[#EEEEEE]">
                Saturday @ 8:00 PM UTC
              </p>
              <p className="text-xs text-slate-400 mt-1 mb-3">
                4 algorithmic challenges • 90 minutes • Rating changes active
              </p>
              <Link
                to="/contests"
                className="text-xs font-bold text-[#76ABAE] hover:underline flex items-center gap-1"
              >
                <span>Register for Contest</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}