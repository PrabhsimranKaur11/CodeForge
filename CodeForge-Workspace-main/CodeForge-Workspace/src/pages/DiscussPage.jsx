import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, ThumbsUp, Eye, Plus, Search, Filter, Clock, Flame, Trash2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import TopicTag from '../components/ui/TopicTag';
import apiClient from '../services/apiClient';

export const MOCK_DISCUSSIONS = [
  {
    id: 'optimal-two-sum-patterns',
    title: 'Intuitive Memory & Cache Locality Breakdown for Two Sum',
    author: 'cache_forger',
    avatar: null,
    category: 'Algorithms',
    tags: ['Two Sum', 'Hash Map', 'Optimization'],
    upvotes: 142,
    commentsCount: 38,
    views: 1840,
    createdAt: '3 hours ago',
    snippet: 'Why hash map lookup exhibits cache misses in large scale arrays, and when a two-pointer sorted array is practically faster in modern CPUs.',
  },
  {
    id: 'dijkstra-vs-bfs-visualizer',
    title: 'Visualizing Dijkstra: When does greedy edge relaxation actually fail on negative cycles?',
    author: 'graph_theorist',
    avatar: null,
    category: 'Visualizer Lab',
    tags: ['Dijkstra', 'BFS', 'Shortest Path'],
    upvotes: 98,
    commentsCount: 24,
    views: 1210,
    createdAt: '1 day ago',
    snippet: 'Using the CodeForge Visualizer Lab to inspect state changes in Dijkstra’s priority queue when negative weight transitions are introduced.',
  },
  {
    id: 'faang-system-interview-questions-2026',
    title: 'Top 10 Algorithmic Patterns I was asked in FAANG Technical Rounds',
    author: 'senior_eng_sarah',
    avatar: null,
    category: 'Interview Prep',
    tags: ['Interview', 'FAANG', 'Dynamic Programming'],
    upvotes: 312,
    commentsCount: 64,
    views: 4500,
    createdAt: '2 days ago',
    snippet: 'Monotonic stacks, topological sorting, and 0/1 knapsack variants made up 80% of my coding rounds. Here is my complete breakdown.',
  },
];

export default function DiscussPage() {
  const [activeTab, setActiveTab] = useState('popular');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [discussions, setDiscussions] = useState([]);
  const { currentUser } = useTheme();

  const getAuthorName = (author) => {
    if (!author) return 'Anonymous';
    if (typeof author === 'string') return author;
    if (typeof author === 'object') {
      return author.fullName || author.name || author.username || author.email || 'Anonymous';
    }
    return String(author);
  };

  const [likedPosts, setLikedPosts] = useState(() => {
    try {
      const raw = localStorage.getItem('codeforge_liked_discussions');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const handleToggleLike = (postId, e) => {
    e.preventDefault();
    e.stopPropagation();

    const isCurrentlyLiked = Boolean(likedPosts[postId]);
    const updatedLiked = { ...likedPosts, [postId]: !isCurrentlyLiked };
    setLikedPosts(updatedLiked);
    localStorage.setItem('codeforge_liked_discussions', JSON.stringify(updatedLiked));

    // Optimistic / remote sync
    apiClient.upvoteDiscussion(postId).catch(() => {});

    setDiscussions(prev => {
      const updated = prev.map(d => {
        if (String(d.id) === String(postId)) {
          const delta = isCurrentlyLiked ? -1 : 1;
          return { ...d, upvotes: Math.max(0, (d.upvotes || 0) + delta) };
        }
        return d;
      });

      try {
        const stored = JSON.parse(localStorage.getItem('codeforge_discussions') || '[]');
        const updatedStored = stored.map(d => {
          if (String(d.id) === String(postId)) {
            const delta = isCurrentlyLiked ? -1 : 1;
            return { ...d, upvotes: Math.max(0, (d.upvotes || 0) + delta) };
          }
          return d;
        });
        localStorage.setItem('codeforge_discussions', JSON.stringify(updatedStored));
      } catch (_) {}

      return updated;
    });
  };

  const handleDeleteDiscussion = (postId, e) => {
    e.preventDefault();
    e.stopPropagation();

    if (window.confirm('Are you sure you want to delete this discussion post?')) {
      setDiscussions(prev => prev.filter(d => String(d.id) !== String(postId)));

      try {
        const stored = JSON.parse(localStorage.getItem('codeforge_discussions') || '[]');
        const filtered = stored.filter(d => String(d.id) !== String(postId));
        localStorage.setItem('codeforge_discussions', JSON.stringify(filtered));
        localStorage.removeItem(`codeforge_comments_${postId}`);
      } catch (_) {}
    }
  };

  useEffect(() => {
    let isMounted = true;
    const fetchDiscussions = async () => {
      try {
        const remote = await apiClient.getDiscussions();
        if (isMounted && Array.isArray(remote) && remote.length > 0) {
          const formatted = remote.map(d => ({
            id: d._id || d.id,
            title: d.title || 'Untitled Discussion',
            author: getAuthorName(d.author || d.authorName),
            avatar: (typeof d.author === 'object' && d.author?.avatar) ? d.author.avatar : (d.avatar || d.authorAvatar || null),
            category: d.category || 'Algorithms',
            tags: Array.isArray(d.tags) ? d.tags : [],
            upvotes: d.upvotes ?? (Array.isArray(d.upvotedBy) ? d.upvotedBy.length : 0),
            commentsCount: d.commentsCount ?? d.commentCount ?? (Array.isArray(d.comments) ? d.comments.length : 0),
            views: d.views || 0,
            createdAt: d.createdAt ? (isNaN(new Date(d.createdAt).getTime()) ? String(d.createdAt) : new Date(d.createdAt).toLocaleDateString()) : 'recently',
            snippet: d.snippet || (d.content ? d.content.slice(0, 150) + '...' : ''),
          }));
          setDiscussions(formatted);
          return;
        }
      } catch (err) {
        console.warn('Backend discussions fetch error, falling back to local cache', err);
      }

      try {
        const rawStored = localStorage.getItem('codeforge_discussions');
        const stored = rawStored ? JSON.parse(rawStored) : [];
        const combined = Array.isArray(stored) ? [...stored] : [];
        const seen = new Set(combined.map((d) => d.id));
        MOCK_DISCUSSIONS.forEach((d) => {
          if (!seen.has(d.id)) {
            combined.push(d);
          }
        });

        // Update comments count from local storage for each thread if comments exist
        const withCounts = combined.map((disc) => {
          let count = disc.commentsCount ?? disc.commentCount ?? 0;
          try {
            const threadComments = JSON.parse(localStorage.getItem(`codeforge_comments_${disc.id}`));
            if (Array.isArray(threadComments)) {
              count = threadComments.length;
            }
          } catch {}
          return {
            ...disc,
            id: disc.id || disc._id,
            title: disc.title || 'Untitled Discussion',
            author: getAuthorName(disc.author || disc.authorName),
            tags: Array.isArray(disc.tags) ? disc.tags : [],
            commentsCount: count,
          };
        });

        if (isMounted) setDiscussions(withCounts);
      } catch {
        if (isMounted) setDiscussions(MOCK_DISCUSSIONS);
      }
    };

    fetchDiscussions();
    return () => { isMounted = false; };
  }, []);

  const categories = ['All', 'Algorithms', 'Data Structures', 'Interview Prep', 'Visualizer Lab', 'System Design'];

  const filtered = (Array.isArray(discussions) ? discussions : [])
    .filter((d) => {
      if (!d) return false;
      const matchCat = selectedCategory === 'All' || d.category === selectedCategory;
      const q = (search || '').trim().toLowerCase();
      const matchSearch = !q ||
        (d.title || '').toLowerCase().includes(q) ||
        (d.snippet || '').toLowerCase().includes(q);
      return matchCat && matchSearch;
    })
    .sort((a, b) => {
      if (activeTab === 'popular') {
        return (b.upvotes || 0) - (a.upvotes || 0);
      }
      return 0; // retain recent order
    });

  return (
    <div className="space-y-6">
      {/* Top Action */}
      <div className="flex justify-end pb-1">
        <Link
          to="/discuss/new"
          className="px-4 py-2 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-bold text-xs flex items-center gap-2 shadow-sm transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Discussion</span>
        </Link>
      </div>

      {/* Filter Bar */}
      <div className="relative overflow-hidden p-4 rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm space-y-3">
        <div className="relative z-10 space-y-3">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Tabs: Popular vs Recent */}
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('popular')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                  activeTab === 'popular'
                    ? 'bg-[#76ABAE] text-[#222831]'
                    : 'text-slate-600 dark:text-[#EEEEEE]/70 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Flame className="w-3.5 h-3.5" />
                <span>Popular</span>
              </button>
              <button
                onClick={() => setActiveTab('recent')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                  activeTab === 'recent'
                    ? 'bg-[#76ABAE] text-[#222831]'
                    : 'text-slate-600 dark:text-[#EEEEEE]/70 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Recent</span>
              </button>
            </div>

            {/* Search Box */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search topics, questions…"
                className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-[#76ABAE] text-slate-900 dark:text-[#EEEEEE]"
              />
            </div>
          </div>

          {/* Categories Pills */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#76ABAE] text-[#222831] font-bold shadow-sm'
                    : 'bg-slate-100 dark:bg-[#222831] text-slate-600 dark:text-[#EEEEEE]/70 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Discussions List */}
      <div className="space-y-3">
        {filtered.map((item, index) => (
          <div
            key={item.id}
            className="relative overflow-hidden p-5 rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 hover:border-[#76ABAE]/50 shadow-sm transition-all"
          >
            <div className="relative z-10 flex flex-col sm:flex-row items-start justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <span className="font-bold text-[#76ABAE] uppercase tracking-wider">{item.category}</span>
                  <span>•</span>
                  <span>
                    Posted by <strong className="text-slate-700 dark:text-[#EEEEEE]">{getAuthorName(item.author)}</strong>
                  </span>
                  <span>•</span>
                  <span>{item.createdAt}</span>
                </div>

                <Link
                  to={`/discuss/${item.id}`}
                  className="text-base font-bold text-slate-900 dark:text-[#EEEEEE] hover:text-[#76ABAE] transition-colors block"
                >
                  {item.title}
                </Link>

                <p className="text-xs text-slate-600 dark:text-[#EEEEEE]/70 line-clamp-2 leading-relaxed">
                  {item.snippet}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {(Array.isArray(item.tags) ? item.tags : []).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#222831] text-[10px] text-slate-500 dark:text-[#EEEEEE]/60"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions & Metrics */}
              <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0 text-xs text-slate-400 font-mono">
                {/* Like Button */}
                <button
                  type="button"
                  onClick={(e) => handleToggleLike(item.id, e)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                    Boolean(likedPosts && likedPosts[item.id])
                      ? 'bg-[#76ABAE] text-[#222831] border-[#76ABAE] font-bold shadow-xs'
                      : 'border-slate-200 dark:border-slate-700 hover:border-[#76ABAE] text-[#76ABAE] hover:bg-[#76ABAE]/10'
                  }`}
                  title={likedPosts && likedPosts[item.id] ? 'Unlike discussion' : 'Like discussion'}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{item.upvotes}</span>
                </button>

                {/* Comment / Reply Button */}
                <Link
                  to={`/discuss/${item.id}`}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#76ABAE] text-slate-600 dark:text-[#EEEEEE]/80 hover:bg-slate-100 dark:hover:bg-[#222831] transition-all cursor-pointer"
                  title="View discussion & replies"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{item.commentsCount || 0} replies</span>
                </Link>

                <div className="flex items-center gap-2 pt-0.5">
                  <div className="flex items-center gap-1 text-[11px]">
                    <Eye className="w-3.5 h-3.5" />
                    <span>{item.views || 1} views</span>
                  </div>

                  {(item.isOwn || getAuthorName(item.author) === 'You' || getAuthorName(item.author) === (currentUser?.fullName || '')) && (
                    <button
                      type="button"
                      onClick={(e) => handleDeleteDiscussion(item.id, e)}
                      className="p-1 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                      title="Delete your discussion"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
