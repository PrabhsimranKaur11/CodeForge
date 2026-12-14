import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Play,
  Send,
  RotateCcw,
  Code2,
  FileText,
  HelpCircle,
  Clock,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
  Star,
  Share2,
  Terminal,
  Loader2,
  AlertTriangle,
  BookOpen,
  Sparkles,
  Pause,
  Timer,
  ChevronDown,
  Tag,
  Bell,
  BellRing,
  Calendar,
  X,
  Trash2,
  Lock
} from 'lucide-react';
import { apiClient } from '../services/apiClient';
import { executeCode } from '../utils/codeRunner';

export default function ProblemDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [problem, setProblem] = useState(null);
  const [allProblems, setAllProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Tabs & Layout
  const [leftTab, setLeftTab] = useState('description');
  const [consoleTab, setConsoleTab] = useState('testcase');
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);

  // Editor State
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');
  const [code, setCode] = useState('');
  const [isSaved, setIsSaved] = useState(true);
  const [cursorPos, setCursorPos] = useState({ ln: 1, col: 1 });
  const [copied, setCopied] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Timer State (LeetCode-style Practice Timer)
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Execution & Submissions
  const [executing, setExecuting] = useState(false);
  const [executionResult, setExecutionResult] = useState(null);
  const [submissionsList, setSubmissionsList] = useState([]);
  const [submitModal, setSubmitModal] = useState(null);

  // Engagement
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [revealedHintsCount, setRevealedHintsCount] = useState(0);
  const [showTopics, setShowTopics] = useState(false);
  const [showHintDropdown, setShowHintDropdown] = useState(false);
  const [activeHintIndex, setActiveHintIndex] = useState(0);
  const [highlightHint, setHighlightHint] = useState(false);
  const [selectedSubmissionCode, setSelectedSubmissionCode] = useState(null);

  // Reminders Feature
  const [reminderModalOpen, setReminderModalOpen] = useState(false);
  const [currentReminder, setCurrentReminder] = useState(null);
  const [reminderDate, setReminderDate] = useState('');
  const [reminderNote, setReminderNote] = useState('');

  // Editable custom test inputs
  const [customTestCases, setCustomTestCases] = useState([]);

  const editorRef = useRef(null);
  const hintsRef = useRef(null);

  // Timer interval
  useEffect(() => {
    let interval = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimerSeconds(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const formatTimer = (totalSec) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    if (hrs > 0) {
      return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Fetch problem data and all problems for navigation
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);

        // ── Step 1: Instant render from cache/seed (0ms) ──────────────────
        const instant = apiClient.getProblemBySlugSync(slug);
        const allProblemsInstant = apiClient.getInitialProblems();
        setAllProblems(allProblemsInstant);

        if (instant) {
          setProblem(instant);
          setIsBookmarked(!!instant.isBookmarked);
          const visibleCases = (instant.testCases || []).filter(tc => !tc.isHidden);
          setCustomTestCases(visibleCases.map(c => ({ ...c })));
          const savedDraft = localStorage.getItem(`draft_${slug}_${selectedLanguage}`);
          const defaultStarter = instant.starterCode?.[selectedLanguage] || '// Select a language to begin';
          setCode(savedDraft || defaultStarter);
          setTimerSeconds(0);
          setIsTimerRunning(true);
          setError(null);
          setLoading(false); // ← show UI immediately with seed data
        }

        // ── Step 2: Load submissions instantly from localStorage ──────────
        const storedSubmissions = JSON.parse(localStorage.getItem(`submissions_${slug}`) || '[]');
        setSubmissionsList(storedSubmissions);

        // ── Step 3: Load reminders from localStorage (sync) ──────────────
        try {
          const reminders = JSON.parse(localStorage.getItem('codeforge_reminders') || '{}');
          if (reminders[slug]) {
            setCurrentReminder(reminders[slug]);
            setReminderDate(reminders[slug].date || '');
            setReminderNote(reminders[slug].note || '');
          } else {
            setCurrentReminder(null);
            setReminderDate('');
            setReminderNote('');
          }
        } catch {
          setCurrentReminder(null);
        }

        // ── Step 4: Background-fetch full problem from backend (non-blocking) ─
        try {
          const remote = await apiClient.getProblemBySlug(slug);
          if (remote) {
            setProblem(remote);
            setIsBookmarked(!!remote.isBookmarked);
            const visibleCases = (remote.testCases || []).filter(tc => !tc.isHidden);
            setCustomTestCases(visibleCases.map(c => ({ ...c })));
            const savedDraft = localStorage.getItem(`draft_${slug}_${selectedLanguage}`);
            const defaultStarter = remote.starterCode?.[selectedLanguage] || '// Select a language to begin';
            if (!savedDraft) setCode(defaultStarter);
          }
        } catch {}

        // ── Step 5: Background-fetch submissions from backend ─────────────
        try {
          const remoteSubs = await apiClient.getSubmissions(slug);
          if (remoteSubs && remoteSubs.length > 0) {
            const formatted = remoteSubs.map(s => ({
              id: s._id || s.id || Date.now(),
              status: s.verdict || s.status || 'Accepted',
              runtime: s.runtime || '--',
              memory: s.memory || '--',
              language: s.language || 'javascript',
              timestamp: new Date(s.createdAt || s.submittedAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              date: new Date(s.createdAt || s.submittedAt || Date.now()).toLocaleDateString(),
              passedCases: s.testResults ? `${s.testResults.filter(t => t.passed).length}/${s.testResults.length}` : '--',
              code: s.code || '',
            }));
            setSubmissionsList(formatted);
          }
        } catch {}

        if (!instant) {
          setError(`Problem "${slug}" not found.`);
          setLoading(false);
        }
      } catch (err) {
        setError(`Problem "${slug}" not found.`);
        setLoading(false);
      }
    };
    load();
  }, [slug]);

  // Handle language switch
  const handleLanguageChange = (newLang) => {
    setSelectedLanguage(newLang);
    const savedDraft = localStorage.getItem(`draft_${slug}_${newLang}`);
    const defaultStarter = problem?.starterCode?.[newLang] || '// Write your code here';
    setCode(savedDraft || defaultStarter);
  };

  // Code change and draft auto-save
  const handleCodeChange = (e) => {
    const newCode = e.target.value;
    setCode(newCode);
    setIsSaved(false);
    localStorage.setItem(`draft_${slug}_${selectedLanguage}`, newCode);
    setTimeout(() => setIsSaved(true), 400);

    const selStart = e.target.selectionStart;
    const linesUpToCursor = newCode.slice(0, selStart).split('\n');
    setCursorPos({
      ln: linesUpToCursor.length,
      col: linesUpToCursor[linesUpToCursor.length - 1].length + 1,
    });
  };

  const handleCursorMove = (e) => {
    const selStart = e.target.selectionStart;
    const linesUpToCursor = code.slice(0, selStart).split('\n');
    setCursorPos({
      ln: linesUpToCursor.length,
      col: linesUpToCursor[linesUpToCursor.length - 1].length + 1,
    });
  };

  // Tab key indentation support
  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const newCode = code.substring(0, start) + '  ' + code.substring(end);
      setCode(newCode);
      setTimeout(() => {
        if (editorRef.current) {
          editorRef.current.selectionStart = editorRef.current.selectionEnd = start + 2;
        }
      }, 0);
    }
  };

  // Run Code against testcases
  const handleRunCode = async () => {
    if (!problem) return;
    setExecuting(true);
    setConsoleTab('result');

    const casesToRun = customTestCases.length > 0 ? customTestCases : (problem.testCases || []).filter(tc => !tc.isHidden);
    const result = await executeCode(code, problem.functionName || 'twoSum', casesToRun, selectedLanguage);

    setExecutionResult(result);
    setExecuting(false);
    setActiveCaseIdx(0);
  };

  // Submit Code against all testcases
  const handleSubmitCode = async () => {
    if (!problem) return;
    setExecuting(true);
    setConsoleTab('result');

    const allCases = problem.testCases || [];
    const result = await executeCode(code, problem.functionName || 'twoSum', allCases, selectedLanguage);

    setExecutionResult(result);
    setExecuting(false);

    const newSubmission = {
      id: Date.now(),
      status: result.status,
      runtime: result.runtime,
      memory: result.memory,
      language: selectedLanguage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      date: new Date().toLocaleDateString(),
      passedCases: `${result.passedCases}/${result.totalCases}`,
      code: code,
    };

    const updated = [newSubmission, ...submissionsList];
    setSubmissionsList(updated);
    localStorage.setItem(`submissions_${slug}`, JSON.stringify(updated));

    // Persist submission to backend MongoDB
    try {
      await apiClient.saveSubmission({
        problemSlug: slug,
        code,
        language: selectedLanguage,
        verdict: result.status,
        runtime: result.runtime,
        memory: result.memory,
        testResults: (result.results || []).map(r => ({
          passed: !!r.passed,
          input: r.input || '',
          expectedOutput: r.expectedOutput || '',
          actualOutput: r.actualOutput || '',
          error: r.error || '',
        })),
      });
    } catch (saveErr) {
      console.warn('Backend save submission fallback:', saveErr);
    }

    if (result.status === 'Accepted') {
      await apiClient.toggleSolved(problem.slug);
      setProblem(prev => ({ ...prev, isSolved: true }));
      setSubmitModal({
        status: 'Accepted',
        runtime: result.runtime,
        runtimePercentile: result.runtimePercentile,
        memory: result.memory,
        memoryPercentile: result.memoryPercentile,
      });
    }
  };

  const handleResetCode = () => {
    if (window.confirm('Reset code to default template?')) {
      const defaultStarter = problem?.starterCode?.[selectedLanguage] || '';
      setCode(defaultStarter);
      localStorage.removeItem(`draft_${slug}_${selectedLanguage}`);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Reminder save / remove
  const handleSaveReminder = (e) => {
    e.preventDefault();
    if (!reminderDate) {
      alert('Please select a date for the reminder');
      return;
    }
    const today = new Date().toISOString().split('T')[0];
    if (reminderDate < today) {
      alert(`Reminder date cannot be in the past. Please select today (${today}) or a future date.`);
      return;
    }
    const reminders = JSON.parse(localStorage.getItem('codeforge_reminders') || '{}');
    const reminderObj = {
      slug: problem.slug,
      title: problem.title,
      number: problem.number,
      difficulty: problem.difficulty,
      date: reminderDate,
      note: reminderNote || 'Re-solve and review optimal solution',
      createdAt: new Date().toISOString(),
    };
    reminders[problem.slug] = reminderObj;
    localStorage.setItem('codeforge_reminders', JSON.stringify(reminders));
    setCurrentReminder(reminderObj);
    setReminderModalOpen(false);
  };

  const handleRemoveReminder = () => {
    const reminders = JSON.parse(localStorage.getItem('codeforge_reminders') || '{}');
    delete reminders[problem.slug];
    localStorage.setItem('codeforge_reminders', JSON.stringify(reminders));
    setCurrentReminder(null);
    setReminderDate('');
    setReminderNote('');
    setReminderModalOpen(false);
  };

  const currIdx = allProblems.findIndex(p => p.slug === slug);
  const prevProblem = currIdx > 0 ? allProblems[currIdx - 1] : null;
  const nextProblem = currIdx !== -1 && currIdx < allProblems.length - 1 ? allProblems[currIdx + 1] : null;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[75vh] bg-slate-100 dark:bg-[#222831] text-slate-600 dark:text-slate-300">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-[#76ABAE]" />
          <span className="text-xs font-mono text-slate-500 dark:text-[#EEEEEE]/50">Loading CodeForge workspace...</span>
        </div>
      </div>
    );
  }

  if (error || !problem) {
    return (
      <div className="flex items-center justify-center h-[75vh] bg-slate-100 dark:bg-[#222831] text-slate-600 dark:text-slate-300">
        <div className="flex flex-col items-center gap-3">
          <AlertTriangle className="w-10 h-10 text-amber-500" />
          <p className="text-sm font-semibold">{error || 'Problem not found'}</p>
          <Link to="/problems" className="text-xs text-[#76ABAE] hover:underline font-bold">
            ← Back to Problem Library
          </Link>
        </div>
      </div>
    );
  }

  if (problem.isPremium && !apiClient.hasProAccess()) {
    return (
      <div className="flex items-center justify-center min-h-[80vh] bg-slate-100 dark:bg-[#222831] p-4">
        <div className="max-w-md w-full rounded-3xl bg-white dark:bg-[#31363F] border border-[#76ABAE]/30 p-7 shadow-2xl text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center border border-amber-500/30">
            <Lock className="w-7 h-7" />
          </div>
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-amber-500">
              CodeForge Pro Required
            </span>
            <h2 className="text-xl font-black text-slate-900 dark:text-[#EEEEEE] mt-1">
              #{problem.number}. {problem.title}
            </h2>
            <p className="text-xs text-slate-600 dark:text-[#EEEEEE]/70 mt-2 leading-relaxed">
              This is a Pro-locked problem. Complete your Forge Pro checkout to unlock full access to this challenge, test cases, and the code editor.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              to="/problems"
              className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-600 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
            >
              ← Back to Problems
            </Link>
            <Link
              to="/payment?plan=pro"
              className="flex-1 py-2.5 px-4 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] text-xs font-extrabold shadow-md transition-all"
            >
              Unlock Forge Pro →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const examples = problem.examples || [];
  const constraints = problem.constraints || [];
  const hints = problem.hints || [];

  const getDifficultyColor = (diff) => {
    switch (diff?.toLowerCase()) {
      case 'easy': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30';
      case 'medium': return 'text-amber-500 bg-amber-500/10 border-amber-500/30';
      case 'hard': return 'text-rose-500 bg-rose-500/10 border-rose-500/30';
      default: return 'text-slate-400 bg-slate-800 border-slate-700';
    }
  };

  return (
    <div className={`flex flex-col bg-slate-100 dark:bg-[#222831] text-slate-900 dark:text-[#EEEEEE] ${isFullscreen ? 'fixed inset-0 z-50 p-2' : 'mt-4 h-[calc(100vh-84px)]'}`}>
      
      {/* ── Top Bar (Clean CodeForge Theme) ── */}
      <header className="h-11 px-3 bg-white dark:bg-[#31363F] border-b border-slate-200 dark:border-[#76ABAE]/20 flex items-center justify-between text-xs shrink-0 select-none shadow-xs">
        
        {/* Left: Back & Question Selector with Prev/Next */}
        <div className="flex items-center gap-2">
          <Link
            to="/problems"
            className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#222831] transition-colors"
            title="Back to Problems"
          >
            <ChevronLeft className="w-4 h-4" />
          </Link>

          <span className="text-slate-300 dark:text-slate-700">|</span>

          <div className="flex items-center gap-1 bg-slate-50 dark:bg-[#222831] px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700/60">
            <button
              onClick={() => prevProblem && navigate(`/problems/${prevProblem.slug}`)}
              disabled={!prevProblem}
              className="text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:opacity-30 disabled:hover:text-slate-400 transition-colors"
              title={prevProblem ? `Previous: ${prevProblem.title}` : 'No previous problem'}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="font-bold text-slate-800 dark:text-slate-200 px-1 truncate max-w-[160px] sm:max-w-[280px]">
              {problem.number}. {problem.title}
            </span>
            <button
              onClick={() => nextProblem && navigate(`/problems/${nextProblem.slug}`)}
              disabled={!nextProblem}
              className="text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:opacity-30 disabled:hover:text-slate-400 transition-colors"
              title={nextProblem ? `Next: ${nextProblem.title}` : 'No next problem'}
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Center: Run & Submit Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleRunCode}
            disabled={executing}
            className="px-3.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#222831] dark:hover:bg-[#2a303b] text-slate-700 dark:text-[#EEEEEE] font-semibold text-xs flex items-center gap-1.5 transition-colors border border-slate-200 dark:border-[#76ABAE]/30 disabled:opacity-50 cursor-pointer shadow-xs"
            title="Run Code"
          >
            {executing ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#76ABAE]" />
            ) : (
              <Play className="w-3.5 h-3.5 text-[#76ABAE] fill-[#76ABAE]" />
            )}
            <span>Run</span>
          </button>

          <button
            onClick={handleSubmitCode}
            disabled={executing}
            className="px-4 py-1 rounded-lg bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-extrabold text-xs flex items-center gap-1.5 transition-all shadow-xs disabled:opacity-50 cursor-pointer"
            title="Submit Solution"
          >
            {executing ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#222831]" />
            ) : (
              <Send className="w-3.5 h-3.5 text-[#222831]" />
            )}
            <span>Submit</span>
          </button>
        </div>

        {/* Right: Timer, Reminder, & Fullscreen */}
        <div className="flex items-center gap-2">
          
          {/* Practice Timer Widget */}
          <div className="flex items-center gap-1 bg-slate-50 dark:bg-[#222831] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700/60 text-[11px] font-mono text-slate-700 dark:text-slate-300">
            <button
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
              title={isTimerRunning ? 'Pause Timer' : 'Start Timer'}
            >
              {isTimerRunning ? <Pause className="w-3 h-3 text-amber-500" /> : <Timer className="w-3 h-3 text-[#76ABAE]" />}
            </button>
            <span>{formatTimer(timerSeconds)}</span>
            <button
              onClick={() => setTimerSeconds(0)}
              className="p-0.5 hover:text-slate-900 dark:hover:text-white transition-colors ml-1"
              title="Reset Timer"
            >
              <RotateCcw className="w-2.5 h-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" />
            </button>
          </div>

          {/* Set Reminder Button */}
          <button
            onClick={() => setReminderModalOpen(true)}
            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border flex items-center gap-1 transition-all ${
              currentReminder
                ? 'bg-amber-500/15 border-amber-500/40 text-amber-500'
                : 'bg-slate-50 dark:bg-[#222831] border-slate-200 dark:border-slate-700/60 text-slate-600 dark:text-[#EEEEEE]/70 hover:border-[#76ABAE]/50'
            }`}
            title={currentReminder ? `Reminder set for ${currentReminder.date}` : 'Set revision reminder'}
          >
            {currentReminder ? (
              <BellRing className="w-3.5 h-3.5 text-amber-500 fill-amber-500/20" />
            ) : (
              <Bell className="w-3.5 h-3.5 text-[#76ABAE]" />
            )}
            <span className="hidden md:inline">
              {currentReminder ? 'Reminder Set' : 'Remind'}
            </span>
          </button>

          {problem.visualizerTopic && (
            <button
              onClick={() => {
                const visibleCases = (problem.testCases || []).filter(tc => !tc.isHidden);
                const firstCase = visibleCases[0] || (problem.testCases || [])[0];
                navigate(`/visualizer/${problem.visualizerTopic}`, {
                  state: {
                    userCode: code,
                    language: selectedLanguage,
                    problemTitle: problem.title,
                    problemSlug: problem.slug,
                    problemNumber: problem.number,
                    problemDescription: problem.description,
                    standardSolution: problem.starterCode?.[selectedLanguage] || problem.starterCode?.javascript || '',
                    testCase: firstCase,
                  },
                });
              }}
              className="px-2.5 py-1 rounded-lg text-[11px] font-bold text-[#76ABAE] bg-[#76ABAE]/10 hover:bg-[#76ABAE]/20 border border-[#76ABAE]/30 flex items-center gap-1 transition-all cursor-pointer"
              title="Open in Algorithm Visualizer with your code"
            >
              <Sparkles className="w-3 h-3" />
              <span className="hidden lg:inline">Visualizer</span>
            </button>
          )}

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#222831] hover:text-slate-900 dark:hover:text-white transition-colors"
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </header>

      {/* ── Main Workspace Split Grid ── */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-2 p-2 overflow-hidden bg-slate-100 dark:bg-[#222831]">

        {/* ── Left Pane: Problem Description & Tabs (5 Cols) ── */}
        <div className="lg:col-span-5 flex flex-col rounded-2xl bg-white dark:bg-[#31363F] border border-slate-200 dark:border-[#76ABAE]/20 overflow-hidden shadow-xs">
          {/* Tabs Header */}
          <div className="h-9 px-3 bg-slate-50 dark:bg-[#2a2f37] border-b border-slate-200 dark:border-[#76ABAE]/20 flex items-center gap-1 shrink-0 text-xs select-none">
            {[
              { id: 'description', label: 'Description', icon: FileText },
              { id: 'editorial', label: 'Editorial', icon: BookOpen },
              { id: 'solutions', label: 'Solutions', icon: Code2 },
              { id: 'submissions', label: `Submissions (${submissionsList.length})`, icon: Clock },
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = leftTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setLeftTab(tab.id)}
                  className={`h-full px-3 text-xs font-semibold flex items-center gap-1.5 border-b-2 transition-colors ${
                    isActive
                      ? 'border-[#76ABAE] text-[#76ABAE] dark:text-[#76ABAE] font-bold'
                      : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Left Tab Content */}
          <div className="flex-1 overflow-y-auto p-4 text-xs space-y-4">
            {leftTab === 'description' && (
              <>
                <div>
                  <h1 className="text-xl font-black text-slate-900 dark:text-[#EEEEEE] mb-2 tracking-tight">
                    {problem.number}. {problem.title}
                  </h1>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getDifficultyColor(problem.difficulty)}`}>
                      {problem.difficulty}
                    </span>

                    <button
                      onClick={() => setShowTopics(!showTopics)}
                      className="px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-[#222831] hover:bg-slate-200 dark:hover:bg-[#2a303b] text-[11px] text-slate-700 dark:text-slate-300 flex items-center gap-1 border border-slate-200 dark:border-slate-700/60 transition-colors"
                    >
                      <Tag className="w-3 h-3 text-[#76ABAE]" />
                      <span>Topics</span>
                      <ChevronDown className="w-3 h-3 text-slate-400" />
                    </button>

                    <div className="relative">
                      <button
                        onClick={() => {
                          if (hints.length === 0) return;
                          setLeftTab('description');
                          if (revealedHintsCount === 0) {
                            setRevealedHintsCount(1);
                            setActiveHintIndex(0);
                          }
                          setShowHintDropdown(prev => !prev);
                          setHighlightHint(true);
                          setTimeout(() => setHighlightHint(false), 2500);
                          setTimeout(() => {
                            hintsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                          }, 100);
                        }}
                        className={`px-2.5 py-0.5 rounded-lg text-[11px] border flex items-center gap-1 transition-all cursor-pointer ${
                          showHintDropdown
                            ? 'bg-amber-500 text-[#222831] font-bold border-amber-500 shadow-xs'
                            : 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 border-amber-500/30'
                        }`}
                        title="Click to view hints"
                      >
                        <HelpCircle className="w-3 h-3" />
                        <span>
                          {hints.length === 0
                            ? 'No Hints'
                            : revealedHintsCount === 0
                            ? `Hints (${hints.length})`
                            : `Hint ${Math.min(revealedHintsCount, hints.length)}/${hints.length}`}
                        </span>
                        <ChevronDown className={`w-3 h-3 transition-transform ${showHintDropdown ? 'rotate-180' : ''}`} />
                      </button>

                      {/* Dropdown Floating Hint Card directly attached to Hint Button */}
                      {showHintDropdown && hints.length > 0 && (
                        <div className="absolute left-0 top-full mt-1.5 w-80 sm:w-96 rounded-2xl bg-white dark:bg-[#222831] border border-amber-500/40 p-3.5 shadow-2xl z-30 space-y-2.5 animate-in fade-in slide-in-from-top-1">
                          <div className="flex items-center justify-between pb-1.5 border-b border-slate-100 dark:border-slate-700/60 text-xs">
                            <span className="font-bold text-amber-500 flex items-center gap-1.5">
                              <HelpCircle className="w-3.5 h-3.5" />
                              <span>Hint {activeHintIndex + 1} of {hints.length}</span>
                            </span>
                            <button
                              onClick={() => setShowHintDropdown(false)}
                              className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-white"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-slate-800 dark:text-[#EEEEEE] leading-relaxed font-sans">
                            {hints[activeHintIndex]}
                          </div>

                          <div className="flex items-center justify-between pt-1 text-[11px]">
                            <button
                              disabled={activeHintIndex === 0}
                              onClick={() => setActiveHintIndex(p => Math.max(0, p - 1))}
                              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#31363F] hover:bg-slate-200 dark:hover:bg-[#3d434e] text-slate-700 dark:text-slate-300 disabled:opacity-40 font-semibold cursor-pointer"
                            >
                              ← Prev
                            </button>

                            <button
                              onClick={() => {
                                hintsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                                setHighlightHint(true);
                                setTimeout(() => setHighlightHint(false), 2000);
                              }}
                              className="text-[#76ABAE] hover:underline font-semibold text-[10px]"
                            >
                              Scroll to description ↓
                            </button>

                            {activeHintIndex < hints.length - 1 ? (
                              <button
                                onClick={() => {
                                  const nextIdx = activeHintIndex + 1;
                                  setActiveHintIndex(nextIdx);
                                  if (nextIdx >= revealedHintsCount) {
                                    setRevealedHintsCount(nextIdx + 1);
                                  }
                                }}
                                className="px-2.5 py-1 rounded-lg bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-bold cursor-pointer"
                              >
                                Next Hint →
                              </button>
                            ) : (
                              <span className="text-slate-400 font-mono text-[10px]">All hints viewed</span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {showTopics && (
                    <div className="flex flex-wrap gap-1.5 mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-700/60">
                      {(problem.topics || []).map(t => (
                        <span key={t} className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#222831] text-[11px] text-slate-600 dark:text-[#EEEEEE]/70 font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Problem Description */}
                <div className="text-slate-700 dark:text-[#EEEEEE]/90 leading-relaxed space-y-3 font-sans text-[13px]">
                  {problem.description.split('\n').map((line, i) => {
                    if (!line.trim()) return <br key={i} />;
                    const rendered = line.replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#222831] text-[#76ABAE] font-mono text-xs border border-slate-200 dark:border-slate-700/50">$1</code>');
                    return <p key={i} dangerouslySetInnerHTML={{ __html: rendered }} />;
                  })}
                </div>

                {/* Examples */}
                <div className="space-y-3 pt-2">
                  {examples.map((ex, i) => (
                    <div key={i} className="space-y-1.5">
                      <p className="font-bold text-slate-900 dark:text-[#EEEEEE] text-xs">Example {i + 1}:</p>
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700/60 font-mono text-xs space-y-1">
                        <p><span className="text-slate-500 dark:text-slate-400 font-semibold">Input:</span> <span className="text-slate-800 dark:text-slate-200">{ex.input}</span></p>
                        <p><span className="text-slate-500 dark:text-slate-400 font-semibold">Output:</span> <span className="text-slate-800 dark:text-slate-200">{ex.output}</span></p>
                        {ex.explanation && (
                          <p><span className="text-slate-500 dark:text-slate-400 font-semibold">Explanation:</span> <span className="text-slate-600 dark:text-slate-300 font-sans text-xs">{ex.explanation}</span></p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Constraints */}
                {constraints.length > 0 && (
                  <div className="space-y-1.5 pt-2">
                    <p className="font-bold text-slate-900 dark:text-[#EEEEEE] text-xs">Constraints:</p>
                    <ul className="list-disc pl-5 space-y-1 font-mono text-xs text-slate-600 dark:text-slate-400">
                      {constraints.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Progressive Hints Section */}
                {hints.length > 0 && (
                  <div
                    ref={hintsRef}
                    id="problem-hints"
                    className={`space-y-2 pt-2 border-t border-slate-100 dark:border-slate-700/60 rounded-2xl p-2 transition-all duration-300 ${
                      highlightHint ? 'ring-2 ring-amber-500 bg-amber-500/5 shadow-md' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-slate-900 dark:text-[#EEEEEE] text-xs flex items-center gap-1.5">
                        <HelpCircle className="w-3.5 h-3.5 text-amber-500" />
                        <span>Problem Hints ({revealedHintsCount}/{hints.length} revealed)</span>
                      </p>
                      {revealedHintsCount < hints.length ? (
                        <button
                          onClick={() => setRevealedHintsCount(prev => Math.min(hints.length, prev + 1))}
                          className="text-[11px] text-[#76ABAE] font-semibold hover:underline cursor-pointer"
                        >
                          Reveal Hint {revealedHintsCount + 1} →
                        </button>
                      ) : (
                        <button
                          onClick={() => setRevealedHintsCount(0)}
                          className="text-[11px] text-slate-400 hover:text-slate-300 font-semibold cursor-pointer"
                        >
                          Hide All Hints
                        </button>
                      )}
                    </div>

                    <div className="space-y-2">
                      {hints.map((hintText, idx) => {
                        const isRevealed = idx < revealedHintsCount;
                        return (
                          <div
                            key={idx}
                            onClick={() => {
                              if (!isRevealed) setRevealedHintsCount(idx + 1);
                            }}
                            className={`p-3 rounded-xl border text-xs transition-all ${
                              isRevealed
                                ? 'bg-[#76ABAE]/10 border-[#76ABAE]/30 text-slate-800 dark:text-[#EEEEEE]'
                                : 'bg-slate-50 dark:bg-[#222831]/50 border-slate-200 dark:border-slate-700/60 text-slate-400 cursor-pointer hover:border-amber-500/40'
                            }`}
                          >
                            <div className="flex items-center justify-between font-bold mb-1">
                              <span className={isRevealed ? 'text-[#76ABAE]' : 'text-slate-400'}>
                                Hint {idx + 1}
                              </span>
                              {!isRevealed && (
                                <span className="text-[10px] text-amber-500 font-semibold">Click to unlock</span>
                              )}
                            </div>
                            {isRevealed ? (
                              <p className="leading-relaxed font-sans">{hintText}</p>
                            ) : (
                              <p className="text-slate-400/70 italic text-[11px]">Click to reveal this hint and see guidance</p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Engagement Bar */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-700/60 text-slate-500 dark:text-slate-400 text-xs">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => { setLiked(!liked); if (disliked) setDisliked(false); }}
                      className={`flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white transition-colors ${liked ? 'text-[#76ABAE] font-bold' : ''}`}
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 ${liked ? 'fill-[#76ABAE]' : ''}`} />
                      <span>{liked ? 111 : 110}</span>
                    </button>

                    <button
                      onClick={() => { setDisliked(!disliked); if (liked) setLiked(false); }}
                      className={`flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white transition-colors ${disliked ? 'text-rose-500 font-bold' : ''}`}
                    >
                      <ThumbsDown className={`w-3.5 h-3.5 ${disliked ? 'fill-rose-500' : ''}`} />
                      <span>{disliked ? 60 : 59}</span>
                    </button>

                    <button
                      onClick={async () => {
                        await apiClient.toggleBookmark(problem.slug);
                        setIsBookmarked(!isBookmarked);
                      }}
                      className={`p-1 hover:text-slate-900 dark:hover:text-white transition-colors ${isBookmarked ? 'text-amber-500' : ''}`}
                      title={isBookmarked ? "Remove Bookmark" : "Save to My List"}
                    >
                      <Star className={`w-4 h-4 ${isBookmarked ? 'fill-amber-500' : ''}`} />
                    </button>

                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(window.location.href);
                        alert('Problem link copied!');
                      }}
                      className="p-1 hover:text-slate-900 dark:hover:text-white transition-colors"
                      title="Share Problem"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <span className="text-[11px] font-mono text-slate-400">
                    Acceptance: {problem.acceptanceRate}
                  </span>
                </div>
              </>
            )}

            {leftTab === 'editorial' && (
              <div className="space-y-4">
                <h2 className="text-base font-bold text-slate-900 dark:text-[#EEEEEE]">Editorial: {problem.title}</h2>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700/60 space-y-2">
                  <h3 className="font-bold text-[#76ABAE]">Intuition & Algorithmic Strategy</h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-xs">
                    By storing traversed elements and their index in a hash map, we achieve instantaneous O(1) complement lookups, solving the problem in a single linear pass.
                  </p>
                  <div className="pt-2 text-xs font-mono text-slate-500 dark:text-slate-400 space-y-0.5">
                    <p><strong className="text-slate-700 dark:text-slate-200">Time Complexity:</strong> O(N) where N is the length of input array.</p>
                    <p><strong className="text-slate-700 dark:text-slate-200">Space Complexity:</strong> O(N) to tabulate seen values.</p>
                  </div>
                </div>
              </div>
            )}

            {leftTab === 'solutions' && (
              <div className="space-y-3">
                <h2 className="text-base font-bold text-slate-900 dark:text-[#EEEEEE]">Reference Solutions</h2>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700/60 space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-slate-900 dark:text-[#EEEEEE]">Linear Time Hash Map (Optimal)</span>
                    <span className="text-[#76ABAE] font-mono font-semibold">JS / Python / Java / C++</span>
                  </div>
                  <pre className="p-3 rounded-lg bg-[#181B20] font-mono text-[11px] text-slate-200 overflow-x-auto border border-slate-800">
{`function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`}
                  </pre>
                </div>
              </div>
            )}

            {leftTab === 'submissions' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-slate-900 dark:text-[#EEEEEE]">Submissions History</h2>
                  <span className="text-[11px] text-slate-400 font-mono">{submissionsList.length} total</span>
                </div>

                {submissionsList.length === 0 ? (
                  <div className="p-6 text-center text-slate-500 space-y-1">
                    <Clock className="w-6 h-6 mx-auto mb-1 text-slate-400" />
                    <p>No submissions recorded for this problem yet.</p>
                    <p className="text-[11px]">Click "Submit" above to execute all tests and record your solution.</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {submissionsList.map((sub, sIdx) => {
                      const isExpanded = selectedSubmissionCode === (sub.id || sIdx);
                      return (
                        <div
                          key={sub.id || sIdx}
                          className="rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700/60 overflow-hidden text-xs font-mono transition-all"
                        >
                          <div
                            onClick={() => setSelectedSubmissionCode(isExpanded ? null : (sub.id || sIdx))}
                            className="p-3 flex items-center justify-between cursor-pointer hover:bg-slate-100 dark:hover:bg-[#2a303b] transition-colors"
                          >
                            <div className="flex items-center gap-2">
                              {sub.status === 'Accepted' ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                              ) : (
                                <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                              )}
                              <div>
                                <p className={`font-bold ${sub.status === 'Accepted' ? 'text-emerald-500' : 'text-rose-500'}`}>
                                  {sub.status}
                                </p>
                                <p className="text-[10px] text-slate-400">{sub.date} · {sub.timestamp}</p>
                              </div>
                            </div>

                            <div className="text-right text-[11px]">
                              <p className="text-slate-800 dark:text-slate-200 font-bold">{sub.runtime} · {sub.memory}</p>
                              <p className="text-[10px] text-slate-400 uppercase">{sub.language} {sub.passedCases ? `(${sub.passedCases})` : ''}</p>
                            </div>
                          </div>

                          {/* Expanded Code & Details View */}
                          {isExpanded && sub.code && (
                            <div className="p-3 border-t border-slate-200 dark:border-slate-700 bg-[#181B20] text-slate-200">
                              <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-slate-800 text-[10px]">
                                <span className="text-[#76ABAE] font-bold">Submitted Code:</span>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setCode(sub.code);
                                    if (sub.language) setSelectedLanguage(sub.language);
                                    alert('Loaded submission code into editor!');
                                  }}
                                  className="px-2 py-0.5 rounded bg-[#76ABAE]/20 hover:bg-[#76ABAE]/30 text-[#76ABAE] font-bold cursor-pointer"
                                >
                                  Load into Editor
                                </button>
                              </div>
                              <pre className="text-[11px] font-mono whitespace-pre-wrap overflow-x-auto max-h-48 text-slate-300">
                                {sub.code}
                              </pre>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ── Right Pane: Code Editor + Test Console (7 Cols) ── */}
        <div className="lg:col-span-7 flex flex-col gap-2 overflow-hidden">
          
          {/* Top Half: Code Editor */}
          <div className="flex-1 flex flex-col rounded-2xl bg-white dark:bg-[#31363F] border border-slate-200 dark:border-[#76ABAE]/20 overflow-hidden min-h-[320px] shadow-xs">
            {/* Editor Toolbar */}
            <div className="h-9 px-3 bg-slate-50 dark:bg-[#2a2f37] border-b border-slate-200 dark:border-[#76ABAE]/20 flex items-center justify-between text-xs select-none shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-slate-800 dark:text-[#EEEEEE] font-bold flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-[#76ABAE]" />
                  <span>Code</span>
                </span>

                <select
                  value={selectedLanguage}
                  onChange={(e) => handleLanguageChange(e.target.value)}
                  className="bg-white dark:bg-[#222831] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-0.5 text-xs outline-none cursor-pointer focus:border-[#76ABAE] font-medium"
                >
                  <option value="javascript">JavaScript (ES6)</option>
                  <option value="python">Python 3</option>
                  <option value="java">Java 17</option>
                  <option value="cpp">C++ 20</option>
                </select>

                <span className="text-[10px] text-slate-400 font-mono">
                  {isSaved ? 'Draft Saved' : 'Saving...'}
                </span>
              </div>

              <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                <button
                  onClick={handleCopyCode}
                  className="p-1 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#222831] rounded-md transition-colors"
                  title="Copy Code"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>

                <button
                  onClick={handleResetCode}
                  className="p-1 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#222831] rounded-md transition-colors"
                  title="Reset code template"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>

                <span className="text-[11px] font-mono text-slate-400 ml-2">
                  Ln {cursorPos.ln}, Col {cursorPos.col}
                </span>
              </div>
            </div>

            {/* Editable Code Area with Synchronized Line Numbers */}
            <div className="flex-1 flex overflow-hidden bg-[#181B20]">
              {/* Line Numbers */}
              <div className="w-10 py-3 pr-2 select-none text-right font-mono text-xs text-slate-500 bg-[#13161A] border-r border-[#242930] shrink-0 leading-5">
                {code.split('\n').map((_, idx) => (
                  <div key={idx} className={cursorPos.ln === idx + 1 ? 'text-[#76ABAE] font-bold' : ''}>
                    {idx + 1}
                  </div>
                ))}
              </div>

              {/* Bracket-highlighted editor overlay */}
              <div className="flex-1 relative overflow-hidden">
                <pre
                  aria-hidden="true"
                  style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    margin: 0, padding: '12px', fontFamily: 'monospace', fontSize: '12px',
                    lineHeight: '20px', whiteSpace: 'pre', overflowX: 'hidden',
                    overflowY: 'hidden', pointerEvents: 'none', color: '#e2e8f0',
                    background: 'transparent', boxSizing: 'border-box',
                  }}
                  dangerouslySetInnerHTML={{ __html: (() => {
                    const esc = code
                      .replace(/&/g, '&amp;')
                      .replace(/</g, '&lt;')
                      .replace(/>/g, '&gt;');
                    return esc
                      .replace(/([()])/g, '<span style="color:#FFD700">$1</span>')
                      .replace(/([{}])/g, '<span style="color:#76ABAE">$1</span>')
                      .replace(/([[[\]])/g, '<span style="color:#F97316">$1</span>');
                  })() }}
                />
                <textarea
                  ref={editorRef}
                  value={code}
                  onChange={handleCodeChange}
                  onClick={handleCursorMove}
                  onKeyUp={handleCursorMove}
                  onKeyDown={handleKeyDown}
                  spellCheck={false}
                  style={{ color: 'transparent', caretColor: '#e2e8f0', background: 'transparent' }}
                  className="absolute inset-0 w-full h-full p-3 font-mono text-xs resize-none outline-none leading-5 whitespace-pre selection:bg-[#76ABAE]/30"
                />
              </div>
            </div>
          </div>

          {/* Bottom Half: Testcase & Results Console */}
          <div className="h-56 flex flex-col rounded-2xl bg-white dark:bg-[#31363F] border border-slate-200 dark:border-[#76ABAE]/20 overflow-hidden shrink-0 shadow-xs">
            {/* Console Header */}
            <div className="h-8 px-2 bg-slate-50 dark:bg-[#2a2f37] border-b border-slate-200 dark:border-[#76ABAE]/20 flex items-center justify-between text-xs select-none shrink-0">
              <div className="flex items-center gap-1 h-full">
                <button
                  onClick={() => setConsoleTab('testcase')}
                  className={`h-full px-3 font-semibold flex items-center gap-1.5 border-b-2 transition-colors ${
                    consoleTab === 'testcase'
                      ? 'border-[#76ABAE] text-[#76ABAE] font-bold'
                      : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Testcase</span>
                </button>

                <button
                  onClick={() => setConsoleTab('result')}
                  className={`h-full px-3 font-semibold flex items-center gap-1.5 border-b-2 transition-colors ${
                    consoleTab === 'result'
                      ? 'border-[#76ABAE] text-[#76ABAE] font-bold'
                      : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Test Result</span>
                  {executionResult && (
                    <span className={`w-2 h-2 rounded-full ${executionResult.status === 'Accepted' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                  )}
                </button>
              </div>

              {executionResult && consoleTab === 'result' && (
                <div className="flex items-center gap-2 text-[11px] font-mono pr-2">
                  <span className={executionResult.status === 'Accepted' ? 'text-emerald-500 font-bold' : 'text-rose-500 font-bold'}>
                    {executionResult.status}
                  </span>
                  <span className="text-slate-400">|</span>
                  <span className="text-slate-500 dark:text-slate-400">Runtime: {executionResult.runtime}</span>
                </div>
              )}
            </div>

            {/* Console Body */}
            <div className="flex-1 overflow-y-auto p-3 text-xs font-mono bg-white dark:bg-[#222831]">
              {consoleTab === 'testcase' && (
                <div className="space-y-3">
                  {/* Case Tabs */}
                  <div className="flex items-center gap-1.5">
                    {customTestCases.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveCaseIdx(idx)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                          activeCaseIdx === idx
                            ? 'bg-[#76ABAE] text-[#222831] shadow-xs'
                            : 'bg-slate-100 dark:bg-[#31363F] text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-[#3b414c]'
                        }`}
                      >
                        Case {idx + 1}
                      </button>
                    ))}
                  </div>

                  {/* Input parameters */}
                  {customTestCases[activeCaseIdx] && (
                    <div className="space-y-2">
                      <div className="space-y-1">
                        <label className="text-[11px] text-slate-500 dark:text-slate-400 font-bold">Input (editable):</label>
                        <textarea
                          rows={2}
                          value={customTestCases[activeCaseIdx].input}
                          onChange={(e) => {
                            const val = e.target.value;
                            setCustomTestCases(prev => prev.map((c, i) => i === activeCaseIdx ? { ...c, input: val } : c));
                          }}
                          className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#181B20] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-mono outline-none focus:border-[#76ABAE]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] text-slate-500 dark:text-slate-400 font-bold">Expected Output:</label>
                        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#181B20] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs">
                          {customTestCases[activeCaseIdx].expectedOutput}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {consoleTab === 'result' && (
                <div>
                  {executing ? (
                    <div className="flex flex-col items-center justify-center h-32 gap-2 text-slate-400">
                      <Loader2 className="w-6 h-6 animate-spin text-[#76ABAE]" />
                      <span className="text-xs">Executing your code against test cases...</span>
                    </div>
                  ) : !executionResult ? (
                    <div className="flex items-center justify-center h-32 text-slate-400 text-xs">
                      Run your code to evaluate testcases
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {/* Overall Verdict */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-700">
                        <div className="flex items-center gap-2">
                          <span className={`text-base font-bold ${
                            executionResult.status === 'Accepted' ? 'text-emerald-500' : 'text-rose-500'
                          }`}>
                            {executionResult.status}
                          </span>
                          <span className="text-slate-500 dark:text-slate-400 text-[11px]">
                            {executionResult.passedCases}/{executionResult.totalCases} test cases passed
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-[11px]">
                          <span>Runtime: <strong className="text-slate-800 dark:text-slate-200">{executionResult.runtime}</strong></span>
                          <span>Memory: <strong className="text-slate-800 dark:text-slate-200">{executionResult.memory}</strong></span>
                        </div>
                      </div>

                      {/* Case selector tabs */}
                      <div className="flex items-center gap-1.5">
                        {executionResult.results.map((r, idx) => (
                          <button
                            key={idx}
                            onClick={() => setActiveCaseIdx(idx)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 ${
                              activeCaseIdx === idx
                                ? 'bg-[#76ABAE] text-[#222831] font-bold shadow-xs'
                                : 'bg-slate-100 dark:bg-[#31363F] text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                            }`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${r.passed ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                            <span>Case {idx + 1}</span>
                          </button>
                        ))}
                      </div>

                      {/* Detailed comparison for selected case */}
                      {executionResult.results[activeCaseIdx] && (
                        <div className="space-y-2 text-xs">
                          <div className="space-y-1">
                            <span className="text-[11px] text-slate-400 font-semibold">Input:</span>
                            <div className="p-2 rounded-lg bg-slate-50 dark:bg-[#181B20] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800">
                              {executionResult.results[activeCaseIdx].input}
                            </div>
                          </div>

                          <div className="space-y-1">
                            <span className="text-[11px] text-slate-400 font-semibold">Your Output:</span>
                            <div className={`p-2 rounded-lg bg-slate-50 dark:bg-[#181B20] font-bold border border-slate-200 dark:border-slate-800 ${
                              executionResult.results[activeCaseIdx].passed ? 'text-emerald-500' : 'text-rose-500'
                            }`}>
                              {executionResult.results[activeCaseIdx].actualOutput}
                            </div>
                          </div>

                          <div className="space-y-1">
                            <span className="text-[11px] text-slate-400 font-semibold">Expected Output:</span>
                            <div className="p-2 rounded-lg bg-slate-50 dark:bg-[#181B20] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                              {executionResult.results[activeCaseIdx].expectedOutput}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Stdout */}
                      {executionResult.stdout && (
                        <div className="pt-2">
                          <span className="text-[11px] text-slate-400 font-semibold">Stdout:</span>
                          <pre className="p-2 rounded-lg bg-slate-50 dark:bg-[#181B20] text-slate-600 dark:text-slate-400 text-[11px] whitespace-pre-wrap">
                            {executionResult.stdout}
                          </pre>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Set Reminder Modal ── */}
      {reminderModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-3xl bg-white dark:bg-[#31363F] border border-slate-200 dark:border-[#76ABAE]/30 p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-amber-500/15 text-amber-500">
                  <Bell className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-[#EEEEEE]">
                    Set Problem Reminder
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Schedule a study review for #{problem.number} {problem.title}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setReminderModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveReminder} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#76ABAE]" />
                  <span>Target Date & Time *</span>
                </label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split('T')[0]}
                  value={reminderDate}
                  onChange={(e) => setReminderDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-[#EEEEEE] outline-none focus:border-[#76ABAE]"
                />
              </div>

              {/* Quick Preset Buttons */}
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: 'Tomorrow', days: 1 },
                  { label: 'In 3 Days', days: 3 },
                  { label: 'Next Week', days: 7 },
                  { label: 'In 2 Weeks', days: 14 },
                ].map(p => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      const d = new Date();
                      d.setDate(d.getDate() + p.days);
                      setReminderDate(d.toISOString().split('T')[0]);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#222831] hover:bg-slate-200 dark:hover:bg-[#2a303b] text-[10px] text-slate-700 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-700/60"
                  >
                    +{p.days}d ({p.label})
                  </button>
                ))}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                  Revision Notes / Goals
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Try to code optimal O(1) space solution without looking at hints"
                  value={reminderNote}
                  onChange={(e) => setReminderNote(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-[#EEEEEE] outline-none focus:border-[#76ABAE] resize-none"
                />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700">
                {currentReminder ? (
                  <button
                    type="button"
                    onClick={handleRemoveReminder}
                    className="px-3 py-2 rounded-xl text-rose-500 hover:bg-rose-500/10 font-semibold text-xs flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete Reminder</span>
                  </button>
                ) : <div />}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setReminderModalOpen(false)}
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

      {/* ── Submission Accepted Modal ── */}
      {submitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-3xl bg-white dark:bg-[#31363F] border border-[#76ABAE]/50 p-6 shadow-2xl text-center space-y-4 animate-in fade-in zoom-in-95">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <h2 className="text-2xl font-black text-emerald-500">Accepted</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">All test cases passed successfully!</p>
            </div>

            <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 text-left">
              <div>
                <p className="text-[10px] text-slate-400 font-semibold uppercase">Runtime</p>
                <p className="text-lg font-bold text-slate-900 dark:text-[#EEEEEE] font-mono">{submitModal.runtime}</p>
                <p className="text-[10px] text-emerald-500">Beats {submitModal.runtimePercentile}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-semibold uppercase">Memory</p>
                <p className="text-lg font-bold text-slate-900 dark:text-[#EEEEEE] font-mono">{submitModal.memory}</p>
                <p className="text-[10px] text-emerald-500">Beats {submitModal.memoryPercentile}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => setSubmitModal(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#222831] dark:hover:bg-[#2a303b] text-slate-700 dark:text-[#EEEEEE] text-xs font-bold transition-colors"
              >
                Continue Coding
              </button>
              {nextProblem && (
                <button
                  onClick={() => {
                    setSubmitModal(null);
                    navigate(`/problems/${nextProblem.slug}`);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] text-xs font-bold transition-colors"
                >
                  Next Problem →
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}