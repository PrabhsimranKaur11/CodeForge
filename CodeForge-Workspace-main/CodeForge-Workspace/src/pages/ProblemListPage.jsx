import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  Bookmark,
  CheckCircle2,
  Sparkles,
  ArrowUpDown,
  Terminal,
  Loader2,
  Star,
  Calendar as CalendarIcon,
  Bell,
  BellRing,
  ChevronLeft,
  ChevronRight,
  Clock,
  CheckSquare,
  Square,
  ListTodo,
  Pin,
  CalendarCheck,
  X,
  Trash2,
  Flame,
  ArrowRight,
  HelpCircle,
  Lock,
  Settings,
  Edit2,
  Plus,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import DifficultyBadge from '../components/ui/DifficultyBadge';
import TopicTag from '../components/ui/TopicTag';
import { apiClient } from '../services/apiClient';
import { useTheme } from '../context/ThemeContext';

// Isolated Countdown component to prevent full page re-renders every 1s
function CountdownBadge() {
  const [timeLeft, setTimeLeft] = useState(() => {
    const now = new Date();
    const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
    const diffMs = Math.max(0, endOfDay - now);
    const hrs = String(Math.floor(diffMs / 3600000)).padStart(2, '0');
    const mins = String(Math.floor((diffMs % 3600000) / 60000)).padStart(2, '0');
    const secs = String(Math.floor((diffMs % 60000) / 1000)).padStart(2, '0');
    return `${hrs}:${mins}:${secs}`;
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
      const diffMs = Math.max(0, endOfDay - now);
      const hrs = String(Math.floor(diffMs / 3600000)).padStart(2, '0');
      const mins = String(Math.floor((diffMs % 3600000) / 60000)).padStart(2, '0');
      const secs = String(Math.floor((diffMs % 60000) / 1000)).padStart(2, '0');
      setTimeLeft(`${hrs}:${mins}:${secs}`);
    };
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="text-[10px] font-mono font-bold text-[#76ABAE] bg-[#76ABAE]/15 border border-[#76ABAE]/30 px-2 py-0.5 rounded-full select-none">
      {timeLeft}
    </span>
  );
}

export default function ProblemListPage() {
  const navigate = useNavigate();
  const { streak } = useTheme();

  // Initialize with zero-latency seed/cached problems
  const [rawProblems, setRawProblems] = useState(() => {
    return apiClient.getInitialProblems();
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Active view tab: 'all' | 'todo' | 'reminders'
  const [activeTab, setActiveTab] = useState('all');

  // Topics slider ref & scroll helper
  const topicsScrollRef = useRef(null);
  const scrollTopics = (direction) => {
    if (topicsScrollRef.current) {
      const scrollAmount = direction === 'left' ? -220 : 220;
      topicsScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Filters & Search
  const [search, setSearch] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedAccess, setSelectedAccess] = useState('All');
  const [sortBy, setSortBy] = useState('number');
  const [visibleCount, setVisibleCount] = useState(25);

  // Pro Upgrade Modal for locked questions
  const [proModalProblem, setProModalProblem] = useState(null);
  const hasPro = apiClient.hasProAccess();

  // Reminders state
  const [reminders, setReminders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('codeforge_reminders') || '{}');
    } catch {
      return {};
    }
  });
  const [reminderModalProblem, setReminderModalProblem] = useState(null);
  const [reminderDateInput, setReminderDateInput] = useState('');
  const [reminderNoteInput, setReminderNoteInput] = useState('');

  // Timeline / Calendar state
  const [calendarDate, setCalendarDate] = useState(new Date());
  const [calendarMode, setCalendarMode] = useState('monthly'); // 'monthly' (default) | 'weekly'
  const [timelineMarks, setTimelineMarks] = useState(() => {
    try {
      const saved = localStorage.getItem('codeforge_timeline');
      if (saved) return JSON.parse(saved);
      // Default sample marked timeline dates for October
      return {
        '2026-10-26': { label: 'Daily Practice Goal', type: 'target' },
        '2026-10-28': { label: 'Binary Search Mastery', type: 'timeline' },
        '2026-10-31': { label: 'Halloween Coding Sprint', type: 'deadline' },
      };
    } catch {
      return {};
    }
  });

  const [dateModalOpen, setDateModalOpen] = useState(false);
  const [selectedDateKey, setSelectedDateKey] = useState(null);
  const [dateMarkLabel, setDateMarkLabel] = useState('');
  const [dateMarkType, setDateMarkType] = useState('target');
  const [roadmapOpen, setRoadmapOpen] = useState(false);
  const [milestonesOpen, setMilestonesOpen] = useState(false);

  const topicsList = ['All', 'Arrays', 'Hash Table', 'String', 'Linked List', 'Math', 'Binary Search', 'Two Pointers', 'Stack', 'Tree', 'Graph', 'Dynamic Programming', 'Backtracking', 'Matrix', 'Sorting'];

  // Non-blocking background sync with backend
  useEffect(() => {
    let isMounted = true;
    const syncWithBackend = async () => {
      try {
        const res = await apiClient.fetchRemoteProblems();
        if (res && res.problems && isMounted) {
          setRawProblems(res.problems);
        }
      } catch (err) {
        console.warn('Background sync with backend skipped:', err);
      }
    };
    syncWithBackend();
    return () => { isMounted = false; };
  }, []);

  // Instant client-side memoized filter/search/sort (0ms response time)
  const problems = React.useMemo(() => {
    let list = [...rawProblems];

    if (selectedDifficulty && selectedDifficulty !== 'All') {
      list = list.filter(p => (p.difficulty || '').toLowerCase() === selectedDifficulty.toLowerCase());
    }

    if (selectedTopic && selectedTopic !== 'All') {
      list = list.filter(p => (p.topics || []).includes(selectedTopic));
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(p =>
        (p.title || '').toLowerCase().includes(q) ||
        (p.slug || '').toLowerCase().includes(q) ||
        String(p.number || '').includes(q)
      );
    }

    if (selectedStatus === 'Solved') {
      list = list.filter(p => p.isSolved);
    } else if (selectedStatus === 'Unsolved') {
      list = list.filter(p => !p.isSolved);
    }

    if (selectedAccess === 'Premium') {
      list = list.filter(p => p.isPremium);
    } else if (selectedAccess === 'Free') {
      list = list.filter(p => !p.isPremium);
    }

    if (sortBy === 'acceptance') {
      list.sort((a, b) => parseFloat(b.acceptanceRate) - parseFloat(a.acceptanceRate));
    } else if (sortBy === 'difficulty') {
      const diffMap = { Easy: 1, Medium: 2, Hard: 3 };
      list.sort((a, b) => (diffMap[a.difficulty] || 2) - (diffMap[b.difficulty] || 2));
    } else {
      list.sort((a, b) => (a.number || 0) - (b.number || 0));
    }

    return list;
  }, [rawProblems, search, selectedDifficulty, selectedTopic, selectedStatus, selectedAccess, sortBy]);

  // Reset pagination when any filter changes
  useEffect(() => {
    setVisibleCount(25);
  }, [search, selectedDifficulty, selectedTopic, selectedStatus, selectedAccess, sortBy]);

  // Toggle Bookmark (optimistic + background sync)
  const handleToggleBookmark = async (e, slug) => {
    e.preventDefault();
    e.stopPropagation();
    setRawProblems(prev =>
      prev.map(p => p.slug === slug ? { ...p, isBookmarked: !p.isBookmarked } : p)
    );
    await apiClient.toggleBookmark(slug);
  };

  // Toggle Solved (optimistic + background sync)
  const handleToggleSolved = async (e, slug) => {
    e.preventDefault();
    e.stopPropagation();
    setRawProblems(prev =>
      prev.map(p => p.slug === slug ? { ...p, isSolved: !p.isSolved } : p)
    );
    await apiClient.toggleSolved(slug);
  };

  // Open Reminder Modal for a specific problem
  const openReminderModal = (e, prob) => {
    e.preventDefault();
    e.stopPropagation();
    setReminderModalProblem(prob);
    const existing = reminders[prob.slug];
    if (existing) {
      setReminderDateInput(existing.date || '');
      setReminderNoteInput(existing.note || '');
    } else {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setReminderDateInput(tomorrow.toISOString().split('T')[0]);
      setReminderNoteInput('Review and re-solve without hints');
    }
  };

  const handleSaveReminder = (e) => {
    e.preventDefault();
    if (!reminderModalProblem || !reminderDateInput) return;

    const updated = {
      ...reminders,
      [reminderModalProblem.slug]: {
        slug: reminderModalProblem.slug,
        title: reminderModalProblem.title,
        number: reminderModalProblem.number,
        difficulty: reminderModalProblem.difficulty,
        date: reminderDateInput,
        note: reminderNoteInput,
        createdAt: new Date().toISOString(),
      }
    };
    setReminders(updated);
    localStorage.setItem('codeforge_reminders', JSON.stringify(updated));
    setReminderModalProblem(null);
  };

  const handleDeleteReminder = (slug) => {
    const updated = { ...reminders };
    delete updated[slug];
    setReminders(updated);
    localStorage.setItem('codeforge_reminders', JSON.stringify(updated));
    if (reminderModalProblem?.slug === slug) {
      setReminderModalProblem(null);
    }
  };

  // Calendar calculations
  const year = calendarDate.getFullYear();
  const month = calendarDate.getMonth();
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const fullMonthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const firstDayOfWeek = new Date(year, month, 1).getDay(); // 0 is Sunday
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;
  const currentDayNum = isCurrentMonth ? today.getDate() : null;

  // Current 7-day week view calculation
  const weekDays = React.useMemo(() => {
    const days = [];
    const base = new Date(today);
    const dayOfWeek = base.getDay();
    const startOfWeek = new Date(base);
    startOfWeek.setDate(base.getDate() - dayOfWeek);

    for (let i = 0; i < 7; i++) {
      const d = new Date(startOfWeek);
      d.setDate(startOfWeek.getDate() + i);
      const mStr = String(d.getMonth() + 1).padStart(2, '0');
      const dStr = String(d.getDate()).padStart(2, '0');
      const key = `${d.getFullYear()}-${mStr}-${dStr}`;
      days.push({
        date: d,
        dayNum: d.getDate(),
        key,
        dayLetter: ['S', 'M', 'T', 'W', 'T', 'F', 'S'][d.getDay()],
        isToday: d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear(),
      });
    }
    return days;
  }, [calendarDate]);

  // Handle click on calendar date cell to mark timeline
  const handleDateClick = (dayNum) => {
    const mStr = String(month + 1).padStart(2, '0');
    const dStr = String(dayNum).padStart(2, '0');
    const key = `${year}-${mStr}-${dStr}`;
    setSelectedDateKey(key);

    const existing = timelineMarks[key];
    if (existing) {
      setDateMarkLabel(existing.label || '');
      setDateMarkType(existing.type || 'target');
    } else {
      setDateMarkLabel(`Study milestone for ${monthNames[month]} ${dayNum}`);
      setDateMarkType('target');
    }
    setDateModalOpen(true);
  };

  const handleSaveDateMark = (e) => {
    e.preventDefault();
    if (!selectedDateKey) return;
    const updated = {
      ...timelineMarks,
      [selectedDateKey]: {
        date: selectedDateKey,
        label: dateMarkLabel,
        type: dateMarkType,
        updatedAt: new Date().toISOString(),
      }
    };
    setTimelineMarks(updated);
    localStorage.setItem('codeforge_timeline', JSON.stringify(updated));
    setDateModalOpen(false);
  };

  const handleDeleteDateMark = () => {
    if (!selectedDateKey) return;
    const updated = { ...timelineMarks };
    delete updated[selectedDateKey];
    setTimelineMarks(updated);
    localStorage.setItem('codeforge_timeline', JSON.stringify(updated));
    setDateModalOpen(false);
  };

  // Filtered lists
  const savedProblems = problems.filter(p => p.isBookmarked);
  const solvedSavedCount = savedProblems.filter(p => p.isSolved).length;
  const reminderEntries = Object.values(reminders).filter(r => r && r.date).sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <div className="space-y-5 w-full">
      
      {/* ── View Switcher Tabs & Actions ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-[#76ABAE]/20 pt-1 pb-4 mb-2">
        <div className="flex items-center gap-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
            activeTab === 'all'
              ? 'bg-[#76ABAE] text-[#222831] shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#31363F]/50'
          }`}
        >
          <Terminal className="w-4 h-4" />
          <span>All Problems</span>
          <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${activeTab === 'all' ? 'bg-[#222831]/20 text-[#222831]' : 'bg-slate-200 dark:bg-[#222831] text-slate-600 dark:text-slate-400'}`}>
            {problems.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('todo')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
            activeTab === 'todo'
              ? 'bg-[#76ABAE] text-[#222831] shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#31363F]/50'
          }`}
        >
          <ListTodo className="w-4 h-4" />
          <span>My List / To-Do</span>
          <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${activeTab === 'todo' ? 'bg-[#222831]/20 text-[#222831]' : 'bg-slate-200 dark:bg-[#222831] text-slate-600 dark:text-slate-400'}`}>
            {savedProblems.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('reminders')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
            activeTab === 'reminders'
              ? 'bg-[#76ABAE] text-[#222831] shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#31363F]/50'
          }`}
        >
          <Bell className="w-4 h-4" />
          <span>Scheduled Reminders</span>
          <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${activeTab === 'reminders' ? 'bg-[#222831]/20 text-[#222831]' : 'bg-slate-200 dark:bg-[#222831] text-slate-600 dark:text-slate-400'}`}>
            {reminderEntries.length}
          </span>
        </button>
        </div>

        <button
          onClick={() => {
            if (problems.length > 0) {
              const rand = problems[Math.floor(Math.random() * problems.length)];
              navigate(`/problems/${rand.slug}`);
            }
          }}
          className="px-4 py-2 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-bold text-xs flex items-center gap-2 shadow-sm transition-all shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          <span>Pick Random Problem</span>
        </button>
      </div>

      {/* ── Main Layout: Problems Feed (Flex-1) + Calendar on Right (350px) ── */}
      <div className="flex flex-col lg:flex-row items-start gap-6 w-full">
        
        {/* ── Left Column: Problem Table / List ── */}
        <div className="flex-1 min-w-0 space-y-4">
          
          {/* TAB 1: ALL PROBLEMS */}
          {activeTab === 'all' && (
            <>
              {/* Filter and Search Bar */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#31363F]/80 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm space-y-4">
                {/* Row 1: Search & Filter Controls (Wrap gracefully, no overflow) */}
                <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
                  <div className="relative flex-1 min-w-[220px]">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search by title, #, or pattern..."
                      className="w-full pl-9 pr-4 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-[#76ABAE] text-slate-900 dark:text-[#EEEEEE]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {/* Difficulty Segmented Buttons */}
                    <div className="inline-flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 shrink-0">
                      {['All', 'Easy', 'Medium', 'Hard'].map((diff) => (
                        <button
                          key={diff}
                          type="button"
                          onClick={() => setSelectedDifficulty(diff)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                            selectedDifficulty === diff
                              ? 'bg-[#76ABAE] text-[#222831] font-bold shadow-xs'
                              : 'text-slate-600 dark:text-[#EEEEEE]/70 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {diff}
                        </button>
                      ))}
                    </div>

                    {/* Status Dropdown */}
                    <select
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      className="px-2.5 py-1.5 rounded-xl text-xs bg-slate-100 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-[#EEEEEE] font-medium focus:outline-none cursor-pointer"
                    >
                      <option value="All">Status: All</option>
                      <option value="Solved">Solved</option>
                      <option value="Unsolved">Unsolved</option>
                    </select>

                    {/* Access Dropdown */}
                    <select
                      value={selectedAccess}
                      onChange={(e) => setSelectedAccess(e.target.value)}
                      className="px-2.5 py-1.5 rounded-xl text-xs bg-slate-100 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-[#EEEEEE] font-medium focus:outline-none cursor-pointer"
                    >
                      <option value="All">Access: All</option>
                      <option value="Free">Free</option>
                      <option value="Premium">Pro (Locked)</option>
                    </select>

                    {/* Sort Dropdown */}
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-2.5 py-1.5 rounded-xl text-xs bg-slate-100 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-[#EEEEEE] font-medium focus:outline-none cursor-pointer"
                    >
                      <option value="number">Sort: #</option>
                      <option value="acceptance">Acceptance</option>
                      <option value="difficulty">Difficulty</option>
                    </select>
                  </div>
                </div>

                {/* Row 2: Single-line Topics Slider with Side Arrow Buttons */}
                <div className="flex items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => scrollTopics('left')}
                    className="p-1.5 rounded-lg bg-slate-100 dark:bg-[#222831] hover:bg-[#76ABAE] hover:text-[#222831] text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 transition-all shrink-0 cursor-pointer shadow-xs"
                    title="Scroll left"
                    aria-label="Scroll topics left"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <div
                    ref={topicsScrollRef}
                    className="flex items-center gap-1.5 overflow-x-auto scroll-smooth py-0.5 px-0.5 flex-1"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                  >
                    {topicsList.map((top) => (
                      <TopicTag
                        key={top}
                        topic={top}
                        active={selectedTopic === top}
                        onClick={() => setSelectedTopic(top)}
                        className="text-[11px] shrink-0 whitespace-nowrap"
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollTopics('right')}
                    className="p-1.5 rounded-lg bg-slate-100 dark:bg-[#222831] hover:bg-[#76ABAE] hover:text-[#222831] text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 transition-all shrink-0 cursor-pointer shadow-xs"
                    title="Scroll right"
                    aria-label="Scroll topics right"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Problems Table */}
              <div className="rounded-2xl bg-white dark:bg-[#31363F]/80 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm overflow-hidden flex flex-col">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="sticky top-0 z-20 bg-slate-50 dark:bg-[#222831] text-slate-500 dark:text-[#EEEEEE]/60 uppercase tracking-wider font-semibold text-xs border-b border-slate-200 dark:border-slate-700/60 shadow-xs backdrop-blur-xs">
                      <tr>
                        <th className="py-2.5 px-2 w-10 text-center">Status</th>
                        <th className="py-2.5 px-2 w-12 text-left">#</th>
                        <th className="py-2.5 px-3 text-left min-w-[200px]">Title</th>
                        <th className="py-2.5 px-3 w-24 text-left">Difficulty</th>
                        <th className="py-2.5 px-3 w-20 text-left">Acceptance</th>
                        <th className="py-2.5 px-3 hidden md:table-cell text-left">Topics</th>
                        <th className="py-2.5 px-2 w-20 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700/40">
                      {loading ? (
                        <tr>
                          <td colSpan={7} className="py-12 text-center">
                            <div className="flex flex-col items-center justify-center gap-2 text-slate-400">
                              <Loader2 className="w-6 h-6 animate-spin text-[#76ABAE]" />
                              <span>Loading problem bank...</span>
    </div>
                          </td>
                        </tr>
                      ) : error ? (
                        <tr>
                          <td colSpan={7} className="py-12 text-center text-rose-500 font-semibold">
                            {error}
                          </td>
                        </tr>
                      ) : problems.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="py-12 text-center text-slate-400">
                            No problems match your current search or filters.
                          </td>
                        </tr>
                      ) : (
                        problems.slice(0, visibleCount).map((prob) => {
                          const hasReminder = !!reminders[prob.slug];
                          return (
                            <tr
                              key={prob.slug}
                              onClick={() => {
                                if (prob.isPremium && !hasPro) {
                                  setProModalProblem(prob);
                                } else {
                                  navigate(`/problems/${prob.slug}`);
                                }
                              }}
                              className="hover:bg-slate-50/80 dark:hover:bg-[#222831]/50 transition-colors cursor-pointer group"
                            >
                              <td className="py-2.5 px-2 text-center" onClick={(e) => e.stopPropagation()}>
                                <button
                                  onClick={(e) => handleToggleSolved(e, prob.slug)}
                                  title={prob.isSolved ? "Mark as unsolved" : "Mark as solved"}
                                  className="hover:scale-110 transition-transform"
                                >
                                  {prob.isSolved ? (
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500 inline-block" />
                                  ) : (
                                    <span className="w-3 h-3 rounded-full border-2 border-slate-300 dark:border-slate-600 inline-block hover:border-[#76ABAE]" />
                                  )}
                                </button>
                              </td>
                              <td className="py-2.5 px-2 font-mono text-slate-400 text-sm text-left">
                                {prob.number}
                              </td>
                              <td className="py-2.5 px-3 font-semibold text-sm text-left">
                                <div className="flex items-center gap-2">
                                  <span
                                    className="text-slate-900 dark:text-[#EEEEEE] group-hover:text-[#76ABAE] transition-colors"
                                  >
                                    {prob.title}
                                  </span>
                                  {prob.isPremium && (
                                    <span
                                      className="px-1.5 py-0.5 rounded text-[10px] bg-amber-500/15 text-amber-500 font-bold flex items-center gap-1 border border-amber-500/30 shrink-0"
                                      title="CodeForge Pro Question"
                                    >
                                      <Lock className="w-2.5 h-2.5" />
                                      <span>PRO</span>
                                    </span>
                                  )}
                                  {hasReminder && (
                                    <span
                                      className="px-1.5 py-0.2 rounded text-[10px] bg-amber-500/15 text-amber-500 font-bold flex items-center gap-0.5 border border-amber-500/30"
                                      title={`Reminder set for ${reminders[prob.slug]?.date || ''}`}
                                    >
                                      <Bell className="w-2.5 h-2.5" />
                                      <span>{(reminders[prob.slug]?.date || '').split('-').slice(1).join('/')}</span>
                                    </span>
                                  )}
    </div>
                              </td>
                              <td className="py-2.5 px-3 text-left">
                                <DifficultyBadge difficulty={prob.difficulty} />
                              </td>
                              <td className="py-2.5 px-3 font-mono text-slate-500 dark:text-[#EEEEEE]/60 text-sm text-left">
                                {prob.acceptanceRate}
                              </td>
                              <td className="py-2.5 px-3 hidden md:table-cell text-left">
                                <div className="flex flex-wrap items-center gap-1">
                                  {(prob.topics || []).slice(0, 2).map((t) => (
                                    <span
                                      key={t}
                                      className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#222831] text-xs text-slate-600 dark:text-[#EEEEEE]/70 font-medium whitespace-nowrap"
                                    >
                                      {t}
                                    </span>
                                  ))}
                                  {(prob.topics || []).length > 2 && (
                                    <span className="text-[10px] text-slate-400">
                                      +{prob.topics.length - 2}
                                    </span>
                                  )}
    </div>
                              </td>
                              <td className="py-2.5 px-2 text-center" onClick={(e) => e.stopPropagation()}>
                                <div className="flex items-center justify-center gap-1">
                                  {/* Set Reminder Button */}
                                  <button
                                    onClick={(e) => openReminderModal(e, prob)}
                                    className={`p-1.5 rounded-lg transition-colors ${
                                      hasReminder
                                        ? 'text-amber-500 bg-amber-500/10 hover:bg-amber-500/20'
                                        : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-[#222831]'
                                    }`}
                                    title={hasReminder ? "Edit/View Reminder" : "Set Reminder"}
                                  >
                                    {hasReminder ? <BellRing className="w-3.5 h-3.5" /> : <Bell className="w-3.5 h-3.5" />}
                                  </button>

                                  {/* Bookmark / My List Button */}
                                  <button
                                    onClick={(e) => handleToggleBookmark(e, prob.slug)}
                                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#222831] text-slate-400 hover:text-[#76ABAE] transition-colors"
                                    title={prob.isBookmarked ? "Remove from My List" : "Add to My List / To-Do"}
                                  >
                                    <Bookmark
                                      className={`w-3.5 h-3.5 ${prob.isBookmarked ? 'fill-[#76ABAE] text-[#76ABAE]' : ''}`}
                                    />
                                  </button>
    </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Show More / Show Less Pagination Bar */}
                {!loading && problems.length > 0 && (
                  <div className="p-3.5 bg-slate-50/80 dark:bg-[#222831]/70 border-t border-slate-100 dark:border-slate-700/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                    <div className="text-slate-500 dark:text-[#EEEEEE]/60 font-medium">
                      Showing <span className="font-bold text-slate-800 dark:text-[#EEEEEE]">{Math.min(visibleCount, problems.length)}</span> of <span className="font-bold text-slate-800 dark:text-[#EEEEEE]">{problems.length}</span> problems
                    </div>

                    <div className="flex items-center gap-2">
                      {visibleCount < problems.length ? (
                        <button
                          onClick={() => setVisibleCount((prev) => Math.min(prev + 15, problems.length))}
                          className="px-4 py-1.5 rounded-xl bg-white dark:bg-[#31363F] border border-slate-200 dark:border-[#76ABAE]/30 hover:border-[#76ABAE] text-slate-800 dark:text-[#EEEEEE] font-bold text-xs shadow-xs hover:shadow-sm transition-all flex items-center gap-1.5 cursor-pointer hover:bg-slate-50 dark:hover:bg-[#31363F]/90"
                        >
                          <span>Show More (+15)</span>
                          <ChevronDown className="w-3.5 h-3.5 text-[#76ABAE]" />
                        </button>
                      ) : (
                        problems.length > 15 && (
                          <button
                            onClick={() => setVisibleCount(15)}
                            className="px-3.5 py-1.5 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-[#EEEEEE] font-semibold text-xs transition-colors cursor-pointer"
                          >
                            Show Less
                          </button>
                        )
                      )}

                      {visibleCount < problems.length && (
                        <button
                          onClick={() => setVisibleCount(problems.length)}
                          className="px-3 py-1.5 rounded-xl text-slate-500 dark:text-slate-400 hover:text-[#76ABAE] font-semibold text-xs transition-colors cursor-pointer"
                        >
                          Show All ({problems.length})
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {/* TAB 2: MY LIST / TO-DO LIST */}
          {activeTab === 'todo' && (
            <div className="space-y-4">
              {/* Progress Summary Card */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#31363F]/80 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-[#EEEEEE] flex items-center gap-2">
                    <ListTodo className="w-5 h-5 text-[#76ABAE]" />
                    <span>My Practice To-Do List</span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-[#EEEEEE]/60 mt-0.5">
                    Your personal saved problem checklist. Tick items off as you solve them.
                  </p>
    </div>

                <div className="flex items-center gap-4">
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold mb-1">
                      <span className="text-slate-600 dark:text-slate-400">Completion:</span>
                      <span className="text-[#76ABAE] font-mono">
                        {savedProblems.length > 0 ? Math.round((solvedSavedCount / savedProblems.length) * 100) : 0}%
                      </span>
    </div>
                    <div className="w-36 h-2 rounded-full bg-slate-100 dark:bg-[#222831] overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#76ABAE] to-emerald-400 rounded-full transition-all duration-300"
                        style={{
                          width: `${savedProblems.length > 0 ? (solvedSavedCount / savedProblems.length) * 100 : 0}%`
                        }}
                      />
    </div>
    </div>
                  <span className="text-xs font-mono font-bold text-slate-700 dark:text-[#EEEEEE]">
                    {solvedSavedCount} / {savedProblems.length} Solved
                  </span>
    </div>
    </div>

              {/* To-Do Checklist */}
              {savedProblems.length === 0 ? (
                <div className="p-12 text-center rounded-2xl bg-white dark:bg-[#31363F]/80 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm space-y-3">
                  <Bookmark className="w-10 h-10 text-slate-400 mx-auto" />
                  <h4 className="text-sm font-bold text-slate-800 dark:text-[#EEEEEE]">
                    Your To-Do list is empty!
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                    Click the bookmark icon on any problem in the problemset to save it to your personalized study to-do list.
                  </p>
                  <button
                    onClick={() => setActiveTab('all')}
                    className="px-4 py-2 rounded-xl bg-[#76ABAE] text-[#222831] font-bold text-xs shadow-sm hover:bg-[#68989b] transition-colors"
                  >
                    Browse All Problems →
                  </button>
    </div>
              ) : (
                <div className="space-y-2.5 max-h-[585px] overflow-y-auto pr-1 scroll-smooth">
                  {savedProblems.map((prob) => {
                    const hasReminder = !!reminders[prob.slug];
                    return (
                      <div
                        key={prob.slug}
                        className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                          prob.isSolved
                            ? 'bg-slate-50/70 dark:bg-[#222831]/40 border-slate-200 dark:border-slate-800 opacity-80'
                            : 'bg-white dark:bg-[#31363F]/90 border-slate-200 dark:border-[#76ABAE]/20 hover:border-[#76ABAE]/50 shadow-xs'
                        }`}
                      >
                        <div className="flex items-center gap-3.5 flex-1 min-w-0">
                          {/* Checkbox */}
                          <button
                            onClick={(e) => handleToggleSolved(e, prob.slug)}
                            className="text-slate-400 hover:text-emerald-500 transition-colors shrink-0"
                            title={prob.isSolved ? "Mark incomplete" : "Mark as solved"}
                          >
                            {prob.isSolved ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                            ) : (
                              <Square className="w-5 h-5" />
                            )}
                          </button>

                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-mono text-xs text-slate-400 font-semibold">
                                #{prob.number}
                              </span>
                              <Link
                                to={`/problems/${prob.slug}`}
                                className={`text-sm font-bold truncate transition-colors ${
                                  prob.isSolved
                                    ? 'line-through text-slate-500 dark:text-slate-400'
                                    : 'text-slate-900 dark:text-[#EEEEEE] hover:text-[#76ABAE]'
                                }`}
                              >
                                {prob.title}
                              </Link>
                              <DifficultyBadge difficulty={prob.difficulty} />
    </div>

                            {/* Tags & Reminders info */}
                            <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-500 dark:text-slate-400 flex-wrap">
                              <span>Acceptance: {prob.acceptanceRate}</span>
                              {hasReminder && (
                                <>
                                  <span>•</span>
                                  <span className="text-amber-500 font-semibold flex items-center gap-1">
                                    <Bell className="w-3 h-3" />
                                    <span>Target Date: {reminders[prob.slug].date}</span>
                                  </span>
                                </>
                              )}
    </div>
    </div>
    </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={(e) => openReminderModal(e, prob)}
                            className={`p-2 rounded-xl text-xs font-semibold border transition-all ${
                              hasReminder
                                ? 'bg-amber-500/15 border-amber-500/40 text-amber-500'
                                : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:text-amber-500'
                            }`}
                            title="Set/Edit Reminder"
                          >
                            <Bell className="w-4 h-4" />
                          </button>

                          <Link
                            to={`/problems/${prob.slug}`}
                            className="px-3.5 py-1.5 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-bold text-xs flex items-center gap-1 transition-colors"
                          >
                            <span>Solve</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>

                          <button
                            onClick={(e) => handleToggleBookmark(e, prob.slug)}
                            className="p-1.5 text-slate-400 hover:text-rose-500 transition-colors"
                            title="Remove from My List"
                          >
                            <X className="w-4 h-4" />
                          </button>
    </div>
    </div>
                    );
                  })}
    </div>
              )}
    </div>
          )}

          {/* TAB 3: SCHEDULED REMINDERS */}
          {activeTab === 'reminders' && (
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-white dark:bg-[#31363F]/80 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-[#EEEEEE] flex items-center gap-2">
                    <BellRing className="w-5 h-5 text-amber-500" />
                    <span>Scheduled Problem Reminders ({reminderEntries.length})</span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-[#EEEEEE]/60 mt-0.5">
                    Scheduled revision targets so you never forget to revisit tricky algorithmic patterns.
                  </p>
    </div>
    </div>

              {reminderEntries.length === 0 ? (
                <div className="p-12 text-center rounded-2xl bg-white dark:bg-[#31363F]/80 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm space-y-3">
                  <Bell className="w-10 h-10 text-slate-400 mx-auto" />
                  <h4 className="text-sm font-bold text-slate-800 dark:text-[#EEEEEE]">
                    No reminders set yet
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                    Click the bell icon on any problem to schedule a revision date and personal study notes.
                  </p>
    </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[585px] overflow-y-auto pr-1 scroll-smooth">
                  {reminderEntries.map((rem) => (
                    <div
                      key={rem.slug}
                      className="p-4 rounded-2xl bg-white dark:bg-[#31363F]/80 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm space-y-2.5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#76ABAE]/15 text-[#76ABAE] border border-[#76ABAE]/30 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>Target: {rem.date}</span>
                          </span>

                          <button
                            onClick={() => handleDeleteReminder(rem.slug)}
                            className="p-1 text-slate-400 hover:text-rose-500 transition-colors"
                            title="Delete Reminder"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
    </div>

                        <h4 className="text-sm font-bold text-slate-900 dark:text-[#EEEEEE] mt-2">
                          #{rem.number} {rem.title}
                        </h4>

                        {rem.note && (
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 italic bg-slate-50 dark:bg-[#222831] p-2 rounded-lg border border-slate-100 dark:border-slate-800">
                            "{rem.note}"
                          </p>
                        )}
    </div>

                      <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
                        <DifficultyBadge difficulty={rem.difficulty} />
                        <Link
                          to={`/problems/${rem.slug}`}
                          className="text-xs font-bold text-[#76ABAE] hover:underline flex items-center gap-1"
                        >
                          <span>Review Solution</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
    </div>
    </div>
                  ))}
    </div>
              )}
    </div>
          )}
    </div>

        {/* ── Right Column: Interactive Glass Calendar & Timeline Widget (Shifted to Far Right) ── */}
        <div className="w-full lg:w-[285px] shrink-0 space-y-3 lg:sticky lg:top-20 lg:translate-x-[10px]">
          
          {/* Main Authentic Glass Calendar Card (Adaptive Frosted Glass - 20% reduced height/padding) */}
          <div className="w-full rounded-xl p-2.5 sm:p-3 shadow-md overflow-hidden backdrop-blur-2xl bg-white/75 dark:bg-[#1e242c]/75 border border-white/80 dark:border-white/10 text-slate-900 dark:text-white font-sans space-y-2 relative shadow-[0_12px_35px_rgba(0,0,0,0.05)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
            
            {/* Subtle glass reflection highlight */}
            <div className="absolute inset-0 rounded-2xl pointer-events-none border border-white/60 dark:border-white/10 shadow-[inset_1px_1px_2px_rgba(255,255,255,0.7),inset_-1px_-1px_2px_rgba(0,0,0,0.04)] dark:shadow-[inset_1px_1px_1px_rgba(255,255,255,0.12)]" />

            {/* Header: Tabs (Weekly / Monthly) */}
            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center space-x-1 rounded-lg bg-slate-200/70 dark:bg-black/30 p-0.5 border border-slate-300/40 dark:border-white/10">
                <button
                  onClick={() => setCalendarMode('weekly')}
                  className={`rounded px-2 py-0.5 text-[10px] font-bold transition-all cursor-pointer ${
                    calendarMode === 'weekly'
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-white dark:text-black'
                      : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Weekly
                </button>
                <button
                  onClick={() => setCalendarMode('monthly')}
                  className={`rounded px-2 py-0.5 text-[10px] font-bold transition-all cursor-pointer ${
                    calendarMode === 'monthly'
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-white dark:text-black'
                      : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Monthly
                </button>
              </div>

              <div className="flex items-center gap-1.5"><CountdownBadge /></div>
            </div>

            {/* Date Display and Month Navigation */}
            <div className="flex items-center justify-between relative z-10 pt-0.5">
              <p className="text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                {fullMonthNames[month]}
              </p>
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => setCalendarDate(new Date(year, month - 1, 1))}
                  className="p-1 rounded-full text-slate-600 dark:text-white/70 hover:bg-slate-200/60 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                  title="Previous Month"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setCalendarDate(new Date(year, month + 1, 1))}
                  className="p-1 rounded-full text-slate-600 dark:text-white/70 hover:bg-slate-200/60 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                  title="Next Month"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Weekly vs Monthly Grid */}
            {calendarMode === 'weekly' ? (
              <div className="space-y-1.5 select-none relative z-10">
                <div className="grid grid-cols-7 text-center">
                  {weekDays.map((d, i) => (
                    <span key={i} className="text-[11px] font-bold text-slate-500 dark:text-white/50">{d.dayLetter}</span>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {weekDays.map((d, i) => {
                    const mark = timelineMarks[d.key];
                    return (
                      <button
                        key={i}
                        onClick={() => handleDateClick(d.dayNum)}
                        className={`h-6 w-6 mx-auto rounded-full text-[10px] font-semibold flex flex-col items-center justify-center transition-all duration-200 relative cursor-pointer ${
                          d.isToday
                            ? 'bg-gradient-to-br from-[#76ABAE] to-[#9ECDD0] text-[#222831] shadow-md font-black scale-105'
                            : mark
                            ? 'bg-[#76ABAE]/20 text-[#76ABAE] font-bold border border-[#76ABAE]'
                            : 'hover:bg-slate-200/60 dark:hover:bg-white/20 text-slate-800 dark:text-white'
                        }`}
                      >
                        {d.isToday && (
                          <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-[#222831]" />
                        )}
                        {mark && !d.isToday && (
                          <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-[#76ABAE]" />
                        )}
                        <span>{d.dayNum}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-1 select-none relative z-10">
                <div className="grid grid-cols-7 text-center text-[9px] font-bold text-slate-500 dark:text-white/50 pb-0.5 border-b border-slate-200/80 dark:border-white/10">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
                    <div key={idx}>{day}</div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-0.5 sm:gap-1 text-[11px] pt-0.5">
                  {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
                    <div key={`empty-${idx}`} className="h-6 sm:h-6.5" />
                  ))}
                  {Array.from({ length: daysInMonth }).map((_, idx) => {
                    const dayNum = idx + 1;
                    const mStr = String(month + 1).padStart(2, '0');
                    const dStr = String(dayNum).padStart(2, '0');
                    const dateKey = `${year}-${mStr}-${dStr}`;
                    const isToday = isCurrentMonth && dayNum === currentDayNum;
                    const mark = timelineMarks[dateKey];
                    return (
                      <button
                        key={dayNum}
                        onClick={() => handleDateClick(dayNum)}
                        className={`h-6 sm:h-6.5 rounded-md flex flex-col items-center justify-center relative transition-all duration-150 cursor-pointer text-xs font-semibold ${
                          isToday
                            ? 'bg-gradient-to-br from-[#76ABAE] to-[#9ECDD0] text-[#222831] font-black shadow-xs scale-105'
                            : mark
                            ? 'bg-[#76ABAE]/20 border border-[#76ABAE] text-[#76ABAE] font-bold'
                            : 'hover:bg-slate-200/60 dark:hover:bg-white/15 text-slate-800 dark:text-white/90'
                        }`}
                      >
                        <span>{dayNum}</span>
                        {mark && !isToday && (
                          <span className="w-1 h-1 rounded-full bg-[#76ABAE] mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Compact Notes / Events Action Bar */}
            <div className="pt-2 border-t border-slate-200/80 dark:border-white/15 flex items-center justify-between text-xs relative z-10">
              <button
                onClick={() => {
                  setSelectedDateKey(new Date().toISOString().split('T')[0]);
                  setDateMarkLabel('');
                  setDateModalOpen(true);
                }}
                className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600 hover:text-slate-900 dark:text-white/70 dark:hover:text-white transition-colors cursor-pointer"
              >
                <Edit2 className="h-3 w-3 text-[#76ABAE]" />
                <span>Add note...</span>
              </button>
              <button
                onClick={() => {
                  setSelectedDateKey(new Date().toISOString().split('T')[0]);
                  setDateMarkLabel('');
                  setDateModalOpen(true);
                }}
                className="flex items-center gap-1 rounded-lg bg-slate-900/10 hover:bg-slate-900/15 dark:bg-white/10 dark:hover:bg-white/20 px-2.5 py-1 text-[11px] font-bold text-slate-900 dark:text-white shadow-xs transition-all cursor-pointer"
              >
                <Plus className="h-3 w-3" />
                <span>New Event</span>
              </button>
            </div>
          </div>

          {/* ── Glass Weekly Roadmap Strip (Compact & Collapsible) ── */}
          <div className="rounded-2xl backdrop-blur-xl bg-white/50 dark:bg-white/[0.03] border border-white/60 dark:border-white/[0.08] shadow-xs overflow-hidden transition-all">
            <button
              type="button"
              onClick={() => setRoadmapOpen(!roadmapOpen)}
              className="w-full p-2.5 sm:p-3 flex items-center justify-between text-xs cursor-pointer hover:bg-white/40 dark:hover:bg-white/[0.02] transition-colors"
            >
              <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span>Weekly Roadmap</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-amber-500/15 text-amber-500 font-bold">W44 Active</span>
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 font-semibold">
                  {streak} Day Streak
                </span>
                {roadmapOpen ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
              </div>
            </button>

            {roadmapOpen && (
              <div className="p-3 pt-0 border-t border-slate-100 dark:border-white/[0.05] space-y-2">
                <div className="grid grid-cols-5 gap-1.5 pt-2">
                  {[
                    { id: 'W40', active: false },
                    { id: 'W41', active: false },
                    { id: 'W42', active: false },
                    { id: 'W43', active: false },
                    { id: 'W44', active: true },
                  ].map((wk) => (
                    <div
                      key={wk.id}
                      className={`py-1 text-center rounded-lg text-xs font-black transition-all ${
                        wk.active
                          ? 'bg-gradient-to-r from-[#76ABAE] to-[#9ECDD0] text-[#222831] shadow-[0_0_12px_rgba(118,171,174,0.5)] border border-white/40'
                          : 'backdrop-blur-xs bg-white/40 dark:bg-white/[0.04] text-slate-600 dark:text-slate-400 border border-white/40 dark:border-white/[0.06]'
                      }`}
                    >
                      {wk.id}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── Glass Timeline Milestones List (Compact & Collapsible, flicker-free) ── */}
          <div className="rounded-2xl bg-white/80 dark:bg-[#1e242c]/85 border border-slate-200/80 dark:border-white/10 shadow-xs overflow-hidden">
            <button
              type="button"
              onClick={() => setMilestonesOpen(!milestonesOpen)}
              className="w-full p-2.5 sm:p-3 flex items-center justify-between text-xs cursor-pointer hover:bg-slate-100/50 dark:hover:bg-white/[0.04] transition-colors"
            >
              <span className="font-bold text-slate-900 dark:text-[#EEEEEE] flex items-center gap-1.5">
                <CalendarCheck className="w-3.5 h-3.5 text-[#76ABAE]" />
                <span>Timeline Milestones ({Object.keys(timelineMarks).length})</span>
              </span>
              <div className="flex items-center gap-2">
                {!milestonesOpen && Object.keys(timelineMarks).length > 0 && (
                  <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">
                    {String(Object.values(timelineMarks)[0]?.label || '').slice(0, 16)}...
                  </span>
                )}
                {milestonesOpen ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
              </div>
            </button>

            {milestonesOpen && (
              <div className="p-2.5 pt-0 border-t border-slate-100 dark:border-white/10 space-y-1.5 max-h-40 overflow-y-auto">
                {Object.entries(timelineMarks).length === 0 ? (
                  <p className="text-[11px] text-slate-400 italic py-2 text-center">No timeline milestones set. Click any date on the calendar above to set a target.</p>
                ) : (
                  Object.entries(timelineMarks).map(([dKey, mark]) => (
                    <div
                      key={dKey}
                      className="p-2 rounded-lg bg-slate-50 dark:bg-[#222831]/80 border border-slate-200/60 dark:border-white/10 hover:border-[#76ABAE]/50 flex items-center justify-between text-xs shadow-xs transition-colors"
                    >
                      <div>
                        <p className="font-bold text-slate-800 dark:text-slate-200 text-xs">
                          {mark.label}
                        </p>
                        <p className="text-[10px] font-mono text-[#76ABAE]">{dKey}</p>
                      </div>
                      <button
                        onClick={() => {
                          setSelectedDateKey(dKey);
                          setDateMarkLabel(mark.label);
                          setDateModalOpen(true);
                        }}
                        className="text-[#76ABAE] text-[11px] font-semibold hover:underline"
                      >
                        Edit
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Set Reminder Modal (Triggered from problem row or card) ── */}
      {reminderModalProblem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-3xl bg-white dark:bg-[#31363F] border border-slate-200 dark:border-[#76ABAE]/30 p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-amber-500/15 text-amber-500">
                  <Bell className="w-5 h-5" />
    </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-[#EEEEEE]">
                    Schedule Reminder
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    #{reminderModalProblem.number} {reminderModalProblem.title}
                  </p>
    </div>
    </div>
              <button
                onClick={() => setReminderModalProblem(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
    </div>

            <form onSubmit={handleSaveReminder} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                  Target Date *
                </label>
                <input
                  type="date"
                  required
                  value={reminderDateInput}
                  onChange={(e) => setReminderDateInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-[#EEEEEE] outline-none focus:border-[#76ABAE]"
                />
    </div>

              {/* Quick Preset Buttons */}
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: 'Tomorrow', days: 1 },
                  { label: 'In 3 Days', days: 3 },
                  { label: 'In 7 Days', days: 7 },
                ].map(p => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      const d = new Date();
                      d.setDate(d.getDate() + p.days);
                      setReminderDateInput(d.toISOString().split('T')[0]);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#222831] hover:bg-slate-200 dark:hover:bg-[#2a303b] text-[10px] text-slate-700 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-700/60"
                  >
                    +{p.days}d ({p.label})
                  </button>
                ))}
    </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                  Study Note / Strategy Reminder
                </label>
                <textarea
                  rows={2}
                  value={reminderNoteInput}
                  onChange={(e) => setReminderNoteInput(e.target.value)}
                  placeholder="e.g. Try to write without map lookup, review time complexity"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-[#EEEEEE] outline-none focus:border-[#76ABAE] resize-none"
                />
    </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700">
                {reminders[reminderModalProblem.slug] ? (
                  <button
                    type="button"
                    onClick={() => handleDeleteReminder(reminderModalProblem.slug)}
                    className="px-3 py-2 rounded-xl text-rose-500 hover:bg-rose-500/10 font-semibold text-xs flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                ) : <div />}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setReminderModalProblem(null)}
                    className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold hover:bg-slate-100 dark:hover:bg-[#222831]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-bold shadow-xs transition-colors"
                  >
                    Save Reminder
                  </button>
    </div>
    </div>
            </form>
    </div>
    </div>
      )}

      {/* ── Mark Calendar Date / Timeline Modal (Frosted Glass) ── */}
      {dateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl backdrop-blur-2xl bg-white/90 dark:bg-[#222831]/90 border border-white/60 dark:border-[#76ABAE]/40 p-6 shadow-[0_25px_60px_rgba(0,0,0,0.5)] space-y-4 animate-in fade-in zoom-in-95 relative overflow-hidden">
            {/* Ambient glow in modal */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#76ABAE]/15 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between pb-2 border-b border-white/30 dark:border-white/10">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl backdrop-blur-md bg-[#76ABAE]/20 text-[#76ABAE] border border-[#76ABAE]/30">
                  <CalendarIcon className="w-5 h-5" />
    </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-[#EEEEEE]">
                    Mark Date on Timeline
                  </h3>
                  <p className="text-[11px] font-mono font-bold text-[#76ABAE]">
                    {selectedDateKey}
                  </p>
    </div>
    </div>
              <button
                onClick={() => setDateModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
    </div>

            <form onSubmit={handleSaveDateMark} className="relative z-10 space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                  Milestone Label / Goal *
                </label>
                <input
                  type="text"
                  required
                  value={dateMarkLabel}
                  onChange={(e) => setDateMarkLabel(e.target.value)}
                  placeholder="e.g. Complete 10 Binary Search Problems"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-[#EEEEEE] outline-none focus:border-[#76ABAE]"
                />
    </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                  Target Category
                </label>
                <select
                  value={dateMarkType}
                  onChange={(e) => setDateMarkType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-[#EEEEEE] outline-none focus:border-[#76ABAE]"
                >
                  <option value="target">Study Target Date</option>
                  <option value="deadline">Revision Deadline</option>
                  <option value="contest">Contest / Hackathon Goal</option>
                  <option value="timeline">General Timeline Milestone</option>
                </select>
    </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700">
                {timelineMarks[selectedDateKey] ? (
                  <button
                    type="button"
                    onClick={handleDeleteDateMark}
                    className="px-3 py-2 rounded-xl text-rose-500 hover:bg-rose-500/10 font-semibold text-xs flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear Date</span>
                  </button>
                ) : <div />}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setDateModalOpen(false)}
                    className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold hover:bg-slate-100 dark:hover:bg-[#222831]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-bold shadow-xs transition-colors"
                  >
                    Save to Timeline
                  </button>
    </div>
    </div>
            </form>
    </div>
    </div>
      )}
          {/* ── CodeForge Pro Upgrade Modal (Triggered by locked questions) ── */}
      {proModalProblem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in zoom-in-95">
          <div className="max-w-md w-full rounded-3xl bg-white dark:bg-[#222831] border border-[#76ABAE]/30 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-[#76ABAE]/15 text-[#76ABAE] border border-[#76ABAE]/30 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" />
                <span>CodeForge Pro Question</span>
              </span>
              <button
                onClick={() => setProModalProblem(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white p-1 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-lg font-black text-slate-900 dark:text-[#EEEEEE]">
                #{proModalProblem.number}. {proModalProblem.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-[#EEEEEE]/70 leading-relaxed">
                This problem is part of the premium FAANG Onsite Collection. Upgrade to CodeForge Pro to unlock 100+ premium company challenges, video step-by-step walkthroughs, and unrestricted memory visualizer playback.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#76ABAE]/10 border border-[#76ABAE]/20 text-xs space-y-2 text-slate-800 dark:text-[#EEEEEE] font-medium">
              <div className="flex items-center gap-2">✓ Unlimited Judge0 sandbox compilation & submissions</div>
              <div className="flex items-center gap-2">✓ 100+ FAANG Onsite & Systems Design questions</div>
              <div className="flex items-center gap-2">✓ Interactive Memory Visualizer step debugger</div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setProModalProblem(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Maybe Later
              </button>
              <Link
                to="/payment?plan=pro"
                onClick={() => setProModalProblem(null)}
                className="flex-1 py-2.5 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] text-xs font-bold text-center shadow-md transition-all flex items-center justify-center gap-1"
              >
                Upgrade to Pro →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}