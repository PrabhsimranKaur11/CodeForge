import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Clock, Users, ArrowRight, CheckCircle2, Calendar } from 'lucide-react';
import { apiClient } from '../services/apiClient';

export const CONTESTS = [
  {
    id: 'weekly-108',
    title: 'CodeForge Weekly Contest 108',
    status: 'upcoming',
    duration: '1 hr 30 mins',
    problemsCount: 4,
    startTime: Date.now() + 1000 * 60 * 60 * 28, // ~28 hours from now
    participants: 1420,
    desc: 'Solve 4 handcrafted algorithmic challenges. Rating updates enabled.',
  },
  {
    id: 'biweekly-54',
    title: 'CodeForge Biweekly Contest 54',
    status: 'upcoming',
    duration: '2 hrs 00 mins',
    problemsCount: 4,
    startTime: Date.now() + 1000 * 60 * 60 * 96,
    participants: 890,
    desc: 'Advanced algorithmic problem solving with competitive rating adjustments.',
  },
  {
    id: 'weekly-107',
    title: 'CodeForge Weekly Contest 107',
    status: 'previous',
    duration: '1 hr 30 mins',
    problemsCount: 4,
    startTime: Date.now() - 1000 * 60 * 60 * 120,
    participants: 3240,
    winner: 'algorithmic_master',
    desc: 'Completed on previous weekend. Solved by top global engineers.',
  },
  {
    id: 'weekly-106',
    title: 'CodeForge Weekly Contest 106',
    status: 'previous',
    duration: '1 hr 30 mins',
    problemsCount: 4,
    startTime: Date.now() - 1000 * 60 * 60 * 240,
    participants: 2980,
    winner: 'byte_sorcerer',
    desc: 'Arrays, Sliding Windows, Graph Traversals, and Dynamic Programming.',
  },
];

export default function ContestsPage() {
  const [filter, setFilter] = useState('all');
  const [contestsList, setContestsList] = useState(CONTESTS);

  useEffect(() => {
    const fetchContests = async () => {
      try {
        const data = await apiClient.getContests();
        if (data && data.length > 0) {
          // Normalize live DB records with UI format
          const mapped = data.map(c => ({
            id: c.slug || c._id || c.id,
            slug: c.slug,
            title: c.title,
            status: c.status || 'upcoming',
            duration: c.durationMinutes ? `${Math.floor(c.durationMinutes / 60)} hr ${c.durationMinutes % 60} mins` : '1 hr 30 mins',
            problemsCount: (c.problems && c.problems.length) || 4,
            startTime: new Date(c.startTime).getTime() || (Date.now() + 1000 * 60 * 60 * 24),
            participants: c.participantCount || 1200,
            desc: c.description || 'Algorithmic contest with rating changes.',
          }));
          setContestsList(mapped);
        }
      } catch (err) {
        console.warn('Using local contests fallback:', err);
      }
    };
    fetchContests();
  }, []);

  const filtered = contestsList.filter((c) => {
    if (filter === 'upcoming') return c.status === 'upcoming';
    if (filter === 'previous') return c.status === 'previous';
    return true;
  });

  return (
    <div className="space-y-6">


      {/* Tabs */}
      <div className="flex gap-2 text-xs font-bold">
        {['all', 'upcoming', 'previous'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-xl transition-all capitalize ${
              filter === tab
                ? 'bg-[#76ABAE] text-[#222831] shadow-sm'
                : 'bg-white dark:bg-[#31363F]/70 text-slate-600 dark:text-[#EEEEEE]/70 border border-slate-200 dark:border-[#76ABAE]/20 hover:bg-slate-100'
            }`}
          >
            {tab} Contests
          </button>
        ))}
      </div>

      {/* Contest Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((contest) => {
          const isUpcoming = contest.status === 'upcoming';
          return (
            <div
              key={contest.id}
              className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
            >

              <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                        isUpcoming
                          ? 'bg-amber-500/15 text-amber-500 border border-amber-500/20'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {contest.status}
                    </span>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Users className="w-3.5 h-3.5" />
                      <span>{contest.participants.toLocaleString()} Joined</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-[#EEEEEE] mb-2">
                    {contest.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-[#EEEEEE]/70 mb-5 leading-relaxed">
                    {contest.desc}
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-500 dark:text-[#EEEEEE]/60 mb-6">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#76ABAE]" />
                      <span>Duration: {contest.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Trophy className="w-4 h-4 text-amber-500" />
                      <span>{contest.problemsCount} Challenges</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-700/50 flex items-center justify-between">
                  <Link
                    to={`/contests/${contest.id}/leaderboard`}
                    className="text-xs font-bold text-slate-600 dark:text-[#EEEEEE]/70 hover:text-[#76ABAE] transition-colors"
                  >
                    View Leaderboard
                  </Link>

                  <Link
                    to={`/contests/${contest.id}`}
                    className="px-4 py-2 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm"
                  >
                    <span>{isUpcoming ? 'Register / View' : 'Solve Virtual'}</span>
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
