import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Trophy, Medal, ChevronRight, Search, Clock, ArrowLeft } from 'lucide-react';
import { CONTESTS } from './ContestsPage';

export const MOCK_LEADERBOARD = [
  { rank: 1, username: 'arc_en_ciel', score: 1800, solved: 4, finishTime: '00:38:22', country: 'CA', badge: 'Grandmaster' },
  { rank: 2, username: 'tourist_v2', score: 1800, solved: 4, finishTime: '00:41:09', country: 'JP', badge: 'Grandmaster' },
  { rank: 3, username: 'code_samurai', score: 1800, solved: 4, finishTime: '00:46:55', country: 'SG', badge: 'Master' },
  { rank: 4, username: 'binary_blaze', score: 1200, solved: 3, finishTime: '00:52:14', country: 'DE', badge: 'Master' },
  { rank: 5, username: 'quantum_coder', score: 1200, solved: 3, finishTime: '00:58:30', country: 'US', badge: 'Guardian' },
  { rank: 6, username: 'dev_alex_m', score: 1200, solved: 3, finishTime: '01:04:12', country: 'UK', badge: 'Knight' },
  { rank: 7, username: 'recursion_queen', score: 700, solved: 2, finishTime: '00:24:19', country: 'IN', badge: 'Knight' },
  { rank: 8, username: 'stack_overflow_hero', score: 700, solved: 2, finishTime: '00:31:02', country: 'FR', badge: 'Specialist' },
  { rank: 9, username: 'algo_forger', score: 300, solved: 1, finishTime: '00:11:45', country: 'US', badge: 'Specialist' },
  { rank: 10, username: 'byte_wanderer', score: 300, solved: 1, finishTime: '00:14:18', country: 'BR', badge: 'Pupil' },
];

export default function ContestLeaderboardPage() {
  const { id } = useParams();
  const contest = CONTESTS.find((c) => c.id === id) || CONTESTS[0];
  const [search, setSearch] = useState('');

  const filtered = MOCK_LEADERBOARD.filter((u) =>
    u.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Breadcrumb & Navigation */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#76ABAE]/20 text-xs">
        <div className="flex items-center gap-2 text-slate-500 dark:text-[#EEEEEE]/60">
          <Link to="/contests" className="hover:text-[#76ABAE] transition-colors">
            Contests
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to={`/contests/${contest.id}`} className="hover:text-[#76ABAE] transition-colors">
            {contest.title}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-slate-900 dark:text-[#EEEEEE]">Leaderboard</span>
        </div>

        <Link
          to={`/contests/${contest.id}`}
          className="text-xs font-semibold text-[#76ABAE] hover:underline flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Contest</span>
        </Link>
      </div>

      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-500 block mb-1">
            Global Standings
          </span>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-[#EEEEEE]">
            {contest.title} — Official Leaderboard
          </h1>
          <p className="text-xs text-slate-500 dark:text-[#EEEEEE]/60 mt-1">
            Rankings calculated using problem score weights minus submission penalty time.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search competitor…"
            className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-[#76ABAE]"
          />
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden sm:block rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 dark:bg-[#222831]/80 text-slate-500 dark:text-[#EEEEEE]/50 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-slate-700/60">
            <tr>
              <th className="py-3 px-4 w-16 text-center">Rank</th>
              <th className="py-3 px-4">Competitor</th>
              <th className="py-3 px-4 w-28 text-center">Score</th>
              <th className="py-3 px-4 w-28 text-center">Solved</th>
              <th className="py-3 px-4 w-32 text-center">Finish Time</th>
              <th className="py-3 px-4 w-28 text-center">Tier</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/40">
            {filtered.map((user) => (
              <tr
                key={user.rank}
                className="hover:bg-slate-50/70 dark:hover:bg-[#222831]/40 transition-colors"
              >
                <td className="py-3.5 px-4 text-center font-bold font-mono">
                  {user.rank === 1 ? (
                    <span className="text-amber-500">🥇 1</span>
                  ) : user.rank === 2 ? (
                    <span className="text-slate-400">🥈 2</span>
                  ) : user.rank === 3 ? (
                    <span className="text-amber-700 dark:text-amber-600">🥉 3</span>
                  ) : (
                    <span>{user.rank}</span>
                  )}
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 dark:text-[#EEEEEE]">
                      {user.username}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">({user.country})</span>
                  </div>
                </td>
                <td className="py-3.5 px-4 text-center font-mono font-bold text-[#76ABAE]">
                  {user.score}
                </td>
                <td className="py-3.5 px-4 text-center font-mono font-semibold">
                  {user.solved} / 4
                </td>
                <td className="py-3.5 px-4 text-center font-mono text-slate-400">
                  {user.finishTime}
                </td>
                <td className="py-3.5 px-4 text-center">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-[#222831] text-[#76ABAE]">
                    {user.badge}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Collapsible Cards View */}
      <div className="sm:hidden space-y-3">
        {filtered.map((user) => (
          <div
            key={user.rank}
            className="p-4 rounded-xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm flex items-center justify-between text-xs"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-[#222831] font-mono font-bold flex items-center justify-center shrink-0">
                #{user.rank}
              </span>
              <div>
                <p className="font-bold text-slate-900 dark:text-[#EEEEEE]">{user.username}</p>
                <p className="text-[11px] text-slate-400 font-mono">
                  Solved: {user.solved}/4 • {user.finishTime}
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="font-mono font-bold text-[#76ABAE] text-sm block">
                {user.score} pts
              </span>
              <span className="text-[10px] text-slate-400">{user.badge}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
