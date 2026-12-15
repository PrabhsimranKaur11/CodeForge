import { SEED_PROBLEMS, SEED_CONTESTS, SEED_DISCUSSIONS, SEED_STUDY_PLANS } from '../data/seedData';

const BASE_URL = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api` : '/api';

// Local storage keys for persistent mock adapter state
const STORAGE_KEYS = {
  BOOKMARKS: 'codeforge_bookmarks',
  SOLVED: 'codeforge_solved',
  SUBMISSIONS: 'codeforge_submissions',
  DISCUSSIONS: 'codeforge_discussions',
  USER_PROGRESS: 'codeforge_user_progress',
};

// Helper: load from localStorage
const getStored = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

// Helper: save to localStorage
const setStored = (key, val) => {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {
    console.warn('LocalStorage error:', e);
  }
};

/**
 * Robust API Client with transparent Mock Adapter fallback.
 * Automatically attempts live backend endpoints, failing over gracefully
 * to local seed data and browser persistence.
 */
class ApiClient {
  constructor() {
    this.useMockFallback = true;
  }

  async request(endpoint, options = {}, timeoutMs = 2500) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(`${BASE_URL}${endpoint}`, {
        credentials: 'include',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...(options.headers || {}),
        },
        ...options,
      });
      clearTimeout(timer);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }
      return await res.json();
    } catch (err) {
      clearTimeout(timer);
      if (this.useMockFallback) {
        return null;
      }
      throw err;
    }
  }

  hasProAccess() {
    try {
      const raw = localStorage.getItem('codeforge_subscription');
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      return Boolean(parsed && parsed.txnId);
    } catch {
      return false;
    }
  }

  // Merge remote/cached problems with full SEED_PROBLEMS catalog so no seeded/Pro problems are ever dropped
  _mergeWithSeedProblems(overrideList = []) {
    const solvedSlugs = new Set(getStored(STORAGE_KEYS.SOLVED, ['two-sum']));
    const bookmarkedSlugs = new Set(getStored(STORAGE_KEYS.BOOKMARKS, ['trapping-rain-water']));
    const overrideBySlug = new Map((overrideList || []).map(p => [p.slug, p]));

    const merged = SEED_PROBLEMS.map(seed => {
      const ov = overrideBySlug.get(seed.slug);
      return {
        ...seed,
        ...(ov || {}),
        isPremium: ov?.isPremium !== undefined ? ov.isPremium : Boolean(seed.isPremium),
        isSolved: ov?.isSolved !== undefined ? ov.isSolved : solvedSlugs.has(seed.slug),
        isBookmarked: ov?.isBookmarked !== undefined ? ov.isBookmarked : bookmarkedSlugs.has(seed.slug),
      };
    });

    const seedSlugs = new Set(SEED_PROBLEMS.map(p => p.slug));
    for (const extra of overrideList || []) {
      if (extra?.slug && !seedSlugs.has(extra.slug)) {
        merged.push({
          ...extra,
          isSolved: extra.isSolved !== undefined ? extra.isSolved : solvedSlugs.has(extra.slug),
          isBookmarked: extra.isBookmarked !== undefined ? extra.isBookmarked : bookmarkedSlugs.has(extra.slug),
        });
      }
    }

    return merged;
  }

  // Synchronous, zero-latency initial problems load (from cache merged with seedData)
  getInitialProblems() {
    try {
      const cached = localStorage.getItem('codeforge_problems_cache');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return this._mergeWithSeedProblems(parsed);
        }
      }
    } catch {}

    return this._mergeWithSeedProblems([]);
  }

  // Fast background fetch with timeout and cache update
  async fetchRemoteProblems() {
    const remote = await this.request('/problems', {}, 2500);
    if (remote && remote.problems && remote.problems.length > 0) {
      const enriched = this._mergeWithSeedProblems(remote.problems);
      try {
        localStorage.setItem('codeforge_problems_cache', JSON.stringify(enriched));
      } catch {}
      return { problems: enriched, total: enriched.length };
    }
    return null;
  }

  // ── Problems ───────────────────────────────────────────────
  async getProblems(filters = {}) {
    let problems = null;
    try {
      const cached = localStorage.getItem('codeforge_problems_cache');
      if (cached) {
        problems = JSON.parse(cached);
      }
    } catch {}

    if (!problems || problems.length === 0) {
      const remote = await this.request('/problems', {}, 2000);
      problems = (remote && remote.problems && remote.problems.length > 0) ? remote.problems : [...SEED_PROBLEMS];
    }

    const solvedSlugs = new Set(getStored(STORAGE_KEYS.SOLVED, ['two-sum']));
    const bookmarkedSlugs = new Set(getStored(STORAGE_KEYS.BOOKMARKS, ['trapping-rain-water']));

    problems = problems.map(p => ({
      ...p,
      isSolved: p.isSolved !== undefined ? p.isSolved : solvedSlugs.has(p.slug),
      isBookmarked: p.isBookmarked !== undefined ? p.isBookmarked : bookmarkedSlugs.has(p.slug),
    }));

    if (filters.difficulty && filters.difficulty !== 'All') {
      problems = problems.filter(p => p.difficulty.toLowerCase() === filters.difficulty.toLowerCase());
    }

    if (filters.topic && filters.topic !== 'All') {
      problems = problems.filter(p => p.topics.includes(filters.topic));
    }

    if (filters.search) {
      const q = filters.search.toLowerCase();
      problems = problems.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.number.toString().includes(q)
      );
    }

    if (filters.status === 'Solved') {
      problems = problems.filter(p => p.isSolved);
    } else if (filters.status === 'Unsolved') {
      problems = problems.filter(p => !p.isSolved);
    }

    if (filters.premium === 'Premium') {
      problems = problems.filter(p => p.isPremium);
    } else if (filters.premium === 'Free') {
      problems = problems.filter(p => !p.isPremium);
    }

    if (filters.sortBy === 'acceptance') {
      problems.sort((a, b) => parseFloat(b.acceptanceRate) - parseFloat(a.acceptanceRate));
    } else if (filters.sortBy === 'difficulty') {
      const diffMap = { Easy: 1, Medium: 2, Hard: 3 };
      problems.sort((a, b) => diffMap[a.difficulty] - diffMap[b.difficulty]);
    } else {
      problems.sort((a, b) => a.number - b.number);
    }

    return { problems, total: problems.length };
  }

  // Synchronous instant load from cache or seed — zero network wait
  getProblemBySlugSync(slug) {
    const solvedSlugs = new Set(getStored(STORAGE_KEYS.SOLVED, []));
    const bookmarkedSlugs = new Set(getStored(STORAGE_KEYS.BOOKMARKS, []));

    // Try the full problem cache first (has descriptions, testCases, etc.)
    try {
      const cached = localStorage.getItem(`codeforge_problem_${slug}`);
      if (cached) {
        const p = JSON.parse(cached);
        return {
          ...p,
          isSolved: solvedSlugs.has(slug),
          isBookmarked: bookmarkedSlugs.has(slug),
        };
      }
    } catch {}

    // Fall back to seed data
    const found = SEED_PROBLEMS.find(p => p.slug === slug);
    if (!found) return null;
    return {
      ...found,
      isSolved: solvedSlugs.has(found.slug),
      isBookmarked: bookmarkedSlugs.has(found.slug),
    };
  }

  async getProblemBySlug(slug) {
    // 1. Return seed/cache instantly (no loading spinner)
    const instant = this.getProblemBySlugSync(slug);

    // 2. Background-fetch full problem from backend (1s timeout)
    const remote = await this.request(`/problems/${slug}`, {}, 1000);
    if (remote && remote.problem) {
      const seedMatch = SEED_PROBLEMS.find(p => p.slug === slug);
      const enrichedProblem = {
        ...remote.problem,
        isPremium: remote.problem.isPremium !== undefined ? remote.problem.isPremium : Boolean(seedMatch?.isPremium),
      };
      // Cache the full problem for next visit
      try {
        localStorage.setItem(`codeforge_problem_${slug}`, JSON.stringify(enrichedProblem));
      } catch {}
      return enrichedProblem;
    }

    if (instant) return instant;
    throw new Error(`Problem '${slug}' not found.`);
  }

  async getSubmissionsLocal(problemSlug) {
    const all = getStored(STORAGE_KEYS.SUBMISSIONS, []);
    return all.filter(s => s.problemSlug === problemSlug);
  }

  async toggleBookmark(slug) {
    const remote = await this.request(`/problems/${slug}/bookmark`, { method: 'POST' });
    if (remote && typeof remote.bookmarked === 'boolean') {
      return remote;
    }
    const bookmarks = getStored(STORAGE_KEYS.BOOKMARKS, ['trapping-rain-water']);
    const exists = bookmarks.includes(slug);
    const updated = exists ? bookmarks.filter(s => s !== slug) : [...bookmarks, slug];
    setStored(STORAGE_KEYS.BOOKMARKS, updated);
    return { bookmarked: !exists };
  }

  async toggleSolved(slug) {
    const remote = await this.request(`/problems/${slug}/toggle-solved`, { method: 'POST' });
    if (remote && typeof remote.solved === 'boolean') {
      return remote;
    }
    const solved = getStored(STORAGE_KEYS.SOLVED, ['two-sum']);
    const exists = solved.includes(slug);
    const updated = exists ? solved.filter(s => s !== slug) : [...solved, slug];
    setStored(STORAGE_KEYS.SOLVED, updated);
    return { solved: !exists };
  }

  // ── AI Optimization ───────────────────────────────────────
  async optimizeCode(payload) {
    const remote = await this.request(
      '/ai/optimize',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      15000
    );
    if (remote) return remote;

    // Fallback if backend is unreachable
    return {
      optimizedCode: payload.code,
      explanation: '',
      timeComplexity: 'Optimal',
      spaceComplexity: 'Optimal',
      approach: 'Algorithmic Optimization',
      aiEnabled: false,
    };
  }

  // ── Submissions ────────────────────────────────────────────
  async getSubmissions(problemSlug) {
    const remote = await this.request(`/submissions/${problemSlug}`);
    if (remote && remote.submissions) return remote.submissions;

    const all = getStored(STORAGE_KEYS.SUBMISSIONS, []);
    return all.filter(s => s.problemSlug === problemSlug);
  }

  async saveSubmission(submission) {
    const remote = await this.request('/submissions', {
      method: 'POST',
      body: JSON.stringify(submission),
    });
    if (remote && remote.submission) return remote.submission;

    const all = getStored(STORAGE_KEYS.SUBMISSIONS, []);
    const record = {
      ...submission,
      id: `sub-${Date.now()}`,
      submittedAt: new Date().toISOString(),
    };
    all.unshift(record);
    setStored(STORAGE_KEYS.SUBMISSIONS, all.slice(0, 50)); // keep last 50

    if (submission.verdict === 'Accepted') {
      const solved = getStored(STORAGE_KEYS.SOLVED, []);
      if (!solved.includes(submission.problemSlug)) {
        setStored(STORAGE_KEYS.SOLVED, [...solved, submission.problemSlug]);
      }
    }
    return record;
  }

  // ── Contests ───────────────────────────────────────────────
  async getContests() {
    const remote = await this.request('/contests');
    if (remote && remote.contests) return remote.contests;
    return SEED_CONTESTS;
  }

  async getContestBySlug(slug) {
    const remote = await this.request(`/contests/${slug}`);
    if (remote && remote.contest) return remote.contest;
    const found = SEED_CONTESTS.find(c => c.slug === slug);
    if (!found) throw new Error(`Contest '${slug}' not found.`);
    return found;
  }

  async getContestLeaderboard(slug) {
    const remote = await this.request(`/contests/${slug}/leaderboard`);
    if (remote && remote.leaderboard) return remote.leaderboard;

    // Rich mock leaderboard
    return [
      { rank: 1, username: 'tourist_forge', score: 2400, penaltyTime: 42, solved: 4, country: 'PL' },
      { rank: 2, username: 'algo_zenith', score: 2350, penaltyTime: 51, solved: 4, country: 'US' },
      { rank: 3, username: 'byte_sorcerer', score: 2280, penaltyTime: 58, solved: 4, country: 'IN' },
      { rank: 4, username: 'binary_ninja', score: 1800, penaltyTime: 36, solved: 3, country: 'JP' },
      { rank: 5, username: 'quantum_coder', score: 1750, penaltyTime: 44, solved: 3, country: 'DE' },
      { rank: 6, username: 'dev_artisan', score: 1720, penaltyTime: 49, solved: 3, country: 'CA' },
      { rank: 7, username: 'null_pointer', score: 1200, penaltyTime: 22, solved: 2, country: 'GB' },
      { rank: 8, username: 'you (Your Rank)', score: 700, penaltyTime: 35, solved: 2, country: 'IN', isCurrentUser: true },
      { rank: 9, username: 'stack_overflow', score: 650, penaltyTime: 41, solved: 1, country: 'FR' },
      { rank: 10, username: 'lambda_hero', score: 300, penaltyTime: 12, solved: 1, country: 'BR' },
    ];
  }

  // ── Discussions ────────────────────────────────────────────
  async getDiscussions(filters = {}) {
    const remote = await this.request('/discussions', {}, 2500);
    let discussions = (remote && Array.isArray(remote.discussions))
      ? remote.discussions
      : getStored(STORAGE_KEYS.DISCUSSIONS, SEED_DISCUSSIONS);

    if (!Array.isArray(discussions)) {
      discussions = SEED_DISCUSSIONS;
    }

    if (filters.category && filters.category !== 'All') {
      discussions = discussions.filter(d => (d.category || '').toLowerCase() === filters.category.toLowerCase());
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      discussions = discussions.filter(d =>
        (d.title || '').toLowerCase().includes(q) ||
        (d.content || '').toLowerCase().includes(q) ||
        (Array.isArray(d.tags) && d.tags.some(t => (t || '').toLowerCase().includes(q)))
      );
    }
    return discussions;
  }

  async getDiscussionById(id) {
    const remote = await this.request(`/discussions/${id}`, {}, 2500);
    if (remote && remote.discussion) return remote.discussion;
    let discussions = getStored(STORAGE_KEYS.DISCUSSIONS, SEED_DISCUSSIONS);
    if (!Array.isArray(discussions)) discussions = SEED_DISCUSSIONS;
    const found = discussions.find(d => String(d.id || d._id) === String(id) || d.slug === id);
    if (!found) return discussions[0]; // fallback
    return found;
  }

  async createDiscussion(payload) {
    const remote = await this.request('/discussions', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    if (remote && remote.discussion) return remote.discussion;

    const discussions = getStored(STORAGE_KEYS.DISCUSSIONS, SEED_DISCUSSIONS);
    const newDoc = {
      ...payload,
      id: `disc-${Date.now()}`,
      upvotes: 1,
      views: 1,
      commentCount: 0,
      createdAt: new Date().toISOString(),
    };
    discussions.unshift(newDoc);
    setStored(STORAGE_KEYS.DISCUSSIONS, discussions);
    return newDoc;
  }

  async upvoteDiscussion(id) {
    const remote = await this.request(`/discussions/${id}/upvote`, {
      method: 'POST',
    });
    return remote;
  }

  // ── Study Plans ────────────────────────────────────────────
  async getStudyPlans() {
    const remote = await this.request('/study-plans');
    if (remote && remote.studyPlans) return remote.studyPlans;
    return SEED_STUDY_PLANS;
  }

  async getStudyPlanBySlug(slug) {
    const remote = await this.request(`/study-plans/${slug}`);
    if (remote && remote.studyPlan) return remote.studyPlan;
    const found = SEED_STUDY_PLANS.find(p => p.slug === slug);
    if (!found) throw new Error(`Study Plan '${slug}' not found.`);
    return found;
  }

  // ── User Profile & Stats ───────────────────────────────────
  async getUserProfile(username = 'Current Developer') {
    const solved = getStored(STORAGE_KEYS.SOLVED, ['two-sum']);
    const allProblems = SEED_PROBLEMS;

    const easySolved = allProblems.filter(p => p.difficulty === 'Easy' && solved.includes(p.slug)).length;
    const medSolved = allProblems.filter(p => p.difficulty === 'Medium' && solved.includes(p.slug)).length;
    const hardSolved = allProblems.filter(p => p.difficulty === 'Hard' && solved.includes(p.slug)).length;

    return {
      username: username || 'ForgeDev',
      fullName: 'CodeForge Apprentice',
      avatar: 'CF',
      contestRating: 1684,
      globalRank: '#4,120',
      streak: solved.length > 0 ? undefined : 0,  // let the caller use the context streak
      solvedCount: solved.length,
      totalProblems: allProblems.length,
      difficultyBreakdown: {
        easy: { solved: easySolved, total: 4 },
        medium: { solved: medSolved, total: 5 },
        hard: { solved: hardSolved, total: 3 },
      },
      badges: ['Iron Starter', '7-Day Anvil Streak', 'Array Explorer', 'Contest Warrior'],
      activityHeatmap: this.generateMockHeatmap(),
    };
  }

  generateMockHeatmap() {
    // Generate realistic 52-week activity distribution
    const weeks = [];
    const now = new Date();
    for (let w = 51; w >= 0; w--) {
      const days = [];
      for (let d = 0; d < 7; d++) {
        const rand = Math.random();
        let level = 0;
        if (rand > 0.8) level = 3;
        else if (rand > 0.6) level = 2;
        else if (rand > 0.4) level = 1;
        days.push({ count: level > 0 ? Math.floor(Math.random() * 5) + 1 : 0, level });
      }
      weeks.push(days);
    }
    return weeks;
  }

  async runMockInterview(payload) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    try {
      const res = await fetch(`${BASE_URL}/ai/interview`, {
        method: 'POST',
        credentials: 'include',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.detail || data.message || `HTTP ${res.status}`);
      }
      return data;
    } finally {
      clearTimeout(timer);
    }
  }

  async createRazorpayOrder(payload) {
    const res = await fetch(`${BASE_URL}/payments/razorpay/order`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg =
        data.detail ||
        data.message ||
        (res.status === 500 || res.status === 502 || res.status === 504
          ? 'Payment server is unreachable (ensure CodeForge-backend is running on port 5000).'
          : `HTTP ${res.status}`);
      throw new Error(msg);
    }
    return data;
  }

  async verifyRazorpayPayment(payload) {
    const res = await fetch(`${BASE_URL}/payments/razorpay/verify`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg =
        data.detail ||
        data.message ||
        (res.status === 500 || res.status === 502 || res.status === 504
          ? 'Payment server is unreachable (ensure CodeForge-backend is running on port 5000).'
          : `HTTP ${res.status}`);
      throw new Error(msg);
    }
    return data;
  }

  async checkoutPayment(payload) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const res = await fetch(`${BASE_URL}/payments/checkout`, {
        method: 'POST',
        credentials: 'include',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.detail || data.message || `HTTP ${res.status}`);
      }
      return data;
    } finally {
      clearTimeout(timer);
    }
  }

  async cancelSubscription(email) {
    const res = await fetch(`${BASE_URL}/payments/cancel`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.message || `HTTP ${res.status}`);
    }
    return res.json();
  }

  async getTransactions(params = {}) {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && String(v).trim() !== '') {
        query.set(k, String(v));
      }
    });
    const res = await fetch(`${BASE_URL}/payments/transactions?${query.toString()}`, {
      credentials: 'include',
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg =
        data.detail ||
        data.message ||
        (res.status === 500 || res.status === 502 || res.status === 504
          ? 'Payment server is unreachable (ensure CodeForge-backend is running on port 5000).'
          : `HTTP ${res.status}`);
      throw new Error(msg);
    }
    return data;
  }

  async refundTransaction(id) {
    const res = await fetch(`${BASE_URL}/payments/transactions/${encodeURIComponent(id)}/refund`, {
      method: 'POST',
      credentials: 'include',
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg =
        data.detail ||
        data.message ||
        (res.status === 500 || res.status === 502 || res.status === 504
          ? 'Payment server is unreachable (ensure CodeForge-backend is running on port 5000).'
          : `HTTP ${res.status}`);
      throw new Error(msg);
    }
    return data;
  }
}

export const apiClient = new ApiClient();
export default apiClient;
