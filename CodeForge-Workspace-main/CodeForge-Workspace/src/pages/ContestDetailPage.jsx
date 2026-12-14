import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Trophy, Clock, ChevronRight, Award, Users, CheckCircle2, ArrowRight } from 'lucide-react';
import { CONTESTS } from './ContestsPage';
import DifficultyBadge from '../components/ui/DifficultyBadge';
import { useContestTimer } from '../hooks/useContestTimer';

export default function ContestDetailPage() {
  const { id } = useParams();
  const contest = CONTESTS.find((c) => c.id === id) || CONTESTS[0];

  // Countdown timer using custom hook powered by useReducer
  const timeLeft = useContestTimer({ hours: 27, minutes: 42, seconds: 15 });

  const contestProblems = [
    { num: 'Q1', title: 'Minimum Bit Flips to Balance Arrays', points: 300, difficulty: 'Easy', slug: 'two-sum' },
    { num: 'Q2', title: 'Substrings with Balanced Parity', points: 400, difficulty: 'Medium', slug: 'longest-substring-without-repeating-characters' },
    { num: 'Q3', title: 'Optimal Path in Weighted Flow Network', points: 500, difficulty: 'Medium', slug: 'number-of-islands' },
    { num: 'Q4', title: 'Dynamic Capacity Tree Restructuring', points: 600, difficulty: 'Hard', slug: 'trapping-rain-water' },
  ];

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-[#EEEEEE]/60 pb-3 border-b border-slate-200 dark:border-[#76ABAE]/20">
        <Link to="/contests" className="hover:text-[#76ABAE] transition-colors">
          Contests
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-bold text-slate-900 dark:text-[#EEEEEE]">{contest.title}</span>
      </div>

      {/* Contest Banner Card with Countdown */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-[#1C2026] to-[#222831] border border-[#76ABAE]/30 p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl text-center md:text-left">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
            Official Virtual Contest
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold">{contest.title}</h1>
          <p className="text-xs sm:text-sm text-slate-300">
            {contest.desc} Compete against the global clock.
          </p>
          <div className="flex items-center justify-center md:justify-start gap-4 pt-2 text-xs font-semibold text-slate-400">
            <span>Duration: {contest.duration}</span>
            <span>•</span>
            <span>4 Problems (1800 Total Pts)</span>
          </div>
        </div>

        {/* Live Countdown Display */}
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md text-center shrink-0">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#76ABAE] block mb-2">
            Contest Starts In
          </span>
          <div className="flex items-center gap-2 font-mono">
            <div className="p-2.5 rounded-xl bg-black/40 min-w-[50px]">
              <span className="text-2xl font-black text-[#EEEEEE]">{timeLeft.hours}</span>
              <span className="text-[9px] block text-slate-400">HOURS</span>
            </div>
            <span className="text-xl font-bold text-[#76ABAE]">:</span>
            <div className="p-2.5 rounded-xl bg-black/40 min-w-[50px]">
              <span className="text-2xl font-black text-[#EEEEEE]">{timeLeft.minutes}</span>
              <span className="text-[9px] block text-slate-400">MINS</span>
            </div>
            <span className="text-xl font-bold text-[#76ABAE]">:</span>
            <div className="p-2.5 rounded-xl bg-black/40 min-w-[50px]">
              <span className="text-2xl font-black text-[#9ECDD0]">{timeLeft.seconds}</span>
              <span className="text-[9px] block text-slate-400">SECS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900 dark:text-[#EEEEEE]">
          Contest Problems
        </h2>
        <Link
          to={`/contests/${contest.id}/leaderboard`}
          className="text-xs font-bold text-[#76ABAE] hover:underline flex items-center gap-1"
        >
          <span>Live Leaderboard</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Problem Cards List */}
      <div className="space-y-3">
        {contestProblems.map((p) => (
          <div
            key={p.num}
            className="p-4 rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm flex items-center justify-between gap-4 hover:border-[#76ABAE]/40 transition-all"
          >
            <div className="flex items-center gap-4">
              <span className="w-10 h-10 rounded-xl bg-[#76ABAE]/15 border border-[#76ABAE]/30 text-[#76ABAE] font-black text-xs flex items-center justify-center shrink-0">
                {p.num}
              </span>
              <div>
                <Link
                  to={`/problems/${p.slug}`}
                  className="text-sm font-bold text-slate-900 dark:text-[#EEEEEE] hover:text-[#76ABAE] transition-colors"
                >
                  {p.title}
                </Link>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs font-mono text-slate-400 font-semibold">{p.points} pts</span>
                  <DifficultyBadge difficulty={p.difficulty} />
                </div>
              </div>
            </div>

            <Link
              to={`/problems/${p.slug}`}
              className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-[#222831] hover:bg-[#76ABAE] hover:text-[#222831] font-bold text-xs transition-all flex items-center gap-1.5 shrink-0"
            >
              <span>Solve</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
