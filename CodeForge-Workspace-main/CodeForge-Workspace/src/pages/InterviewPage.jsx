import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  ChevronRight,
  Send,
  Loader2,
  Bot,
  User,
  Award,
  AlertCircle,
} from 'lucide-react';
import { BorderBeam } from '../components/ui/border-beam';
import apiClient from '../services/apiClient';

export const CURATED_LISTS = [
  {
    id: 'forge-75',
    title: 'The Forge 75',
    subtitle: 'Essential patterns covering 90% of technical interview questions',
    problemsCount: 75,
    difficultySplit: '20E · 45M · 10H',
    tags: ['Patterns', 'All Topics', 'Essential'],
  },
  {
    id: 'top-cloud-scale',
    title: 'Cloud & Systems Top 50',
    subtitle: 'Concurrency, distributed hashing, memory efficiency, and LRU caches',
    problemsCount: 50,
    difficultySplit: '10E · 30M · 10H',
    tags: ['Systems', 'Caches', 'Trees'],
  },
  {
    id: 'faang-rapid-fire',
    title: 'FAANG Rapid-Fire 30',
    subtitle: 'High-frequency algorithmic challenges asked in final onsite loops',
    problemsCount: 30,
    difficultySplit: '5E · 20M · 5H',
    tags: ['Google', 'Meta', 'Amazon', 'Apple'],
  },
];

export const COMPANY_TRACKS = [
  { name: 'Google', count: 48, icon: 'G' },
  { name: 'Meta', count: 42, icon: 'M' },
  { name: 'Amazon', count: 56, icon: 'A' },
  { name: 'Apple', count: 34, icon: '' },
  { name: 'Netflix', count: 28, icon: 'N' },
  { name: 'Microsoft', count: 50, icon: 'MS' },
];

const TOPICS = [
  'Data Structures & Algorithms',
  'Arrays & Hashing',
  'Trees & Graphs',
  'Dynamic Programming',
  'System Design & Caching',
];

export default function InterviewPage() {
  // Mock Interview Timer
  const [secondsRemaining, setSecondsRemaining] = useState(45 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // AI Mock Interview State
  const [company, setCompany] = useState('Google');
  const [topic, setTopic] = useState('Data Structures & Algorithms');
  const [difficulty, setDifficulty] = useState('Medium');
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [sessionActive, setSessionActive] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    let interval = null;
    if (isTimerRunning && secondsRemaining > 0) {
      interval = setInterval(() => {
        setSecondsRemaining((prev) => prev - 1);
      }, 1000);
    } else if (secondsRemaining === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      alert('Mock Interview Time Expired!');
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, secondsRemaining]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const resetTimer = (mins = 45) => {
    setSecondsRemaining(mins * 60);
    setIsTimerRunning(false);
  };

  const formatTimer = () => {
    const m = Math.floor(secondsRemaining / 60);
    const s = secondsRemaining % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const startInterview = async (overrideCompany, overrideTopic) => {
    const targetCompany = overrideCompany || company;
    const targetTopic = overrideTopic || topic;
    if (overrideCompany) setCompany(overrideCompany);
    if (overrideTopic) setTopic(overrideTopic);

    setError('');
    setIsLoading(true);
    setSessionActive(true);
    setMessages([]);
    setSecondsRemaining(45 * 60);
    setIsTimerRunning(true);

    try {
      const data = await apiClient.runMockInterview({
        action: 'start',
        company: targetCompany,
        topic: targetTopic,
        difficulty,
        messages: [],
      });
      setMessages([{ role: 'assistant', content: data.reply }]);
    } catch (err) {
      setError(err.message || 'Failed to start AI interview. Check backend server.');
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = async (action = 'reply') => {
    if (isLoading) return;
    if (action === 'reply' && !input.trim()) return;

    const userText = action === 'evaluate' ? 'Please end the interview and give me my evaluation.' : input.trim();
    const nextMessages = [...messages, { role: 'user', content: userText }];
    setMessages(nextMessages);
    if (action === 'reply') setInput('');
    if (action === 'evaluate') setIsTimerRunning(false);

    setError('');
    setIsLoading(true);
    try {
      const data = await apiClient.runMockInterview({
        action,
        company,
        topic,
        difficulty,
        messages: nextMessages,
      });
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      setError(err.message || 'Failed to get AI response.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Mock Interview Simulation Bar */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-[#1C2026] to-[#222831] border border-[#76ABAE]/30 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
            Timed Mock Interview Mode
          </span>
          <h2 className="text-xl font-bold">Simulate 45-Minute Onsite Rounds</h2>
          <p className="text-xs text-slate-300 mt-1">
            Start an AI-led technical interview or pick a curated collection below.
          </p>
        </div>

        {/* Timer Box */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="p-3 px-5 rounded-2xl bg-black/40 border border-white/10 font-mono text-center">
            <span className="text-3xl font-black text-[#9ECDD0] tracking-wider block">
              {formatTimer()}
            </span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest">
              {isTimerRunning ? 'TIMER RUNNING' : 'PAUSED'}
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <button
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="px-4 py-1.5 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
            >
              {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{isTimerRunning ? 'Pause' : 'Start'}</span>
            </button>
            <button
              onClick={() => resetTimer(45)}
              className="px-4 py-1.5 rounded-xl border border-white/20 hover:bg-white/10 text-xs font-bold flex items-center justify-center gap-1.5 transition-all text-slate-300"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* AI Mock Interviewer Panel */}
      <div className="rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/25 p-5 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#76ABAE]/15 text-[#76ABAE] flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-[#EEEEEE]">
                AI Mock Interviewer
              </h3>
              <p className="text-xs text-slate-500 dark:text-[#EEEEEE]/60">
                Practice live problem-solving, edge cases, and complexity analysis with Gemini AI feedback.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-[#222831] text-slate-800 dark:text-[#EEEEEE] border border-slate-200 dark:border-white/10"
            >
              {COMPANY_TRACKS.map((c) => (
                <option key={c.name} value={c.name}>{c.name}</option>
              ))}
              <option value="General Tech">General Tech</option>
            </select>

            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-[#222831] text-slate-800 dark:text-[#EEEEEE] border border-slate-200 dark:border-white/10"
            >
              {TOPICS.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>

            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-[#222831] text-slate-800 dark:text-[#EEEEEE] border border-slate-200 dark:border-white/10"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>

            <button
              onClick={() => startInterview()}
              disabled={isLoading}
              className="px-4 py-1.5 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] disabled:opacity-50 text-[#222831] font-bold text-xs flex items-center gap-1.5 transition-all"
            >
              {isLoading && !sessionActive ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current" />
              )}
              <span>{sessionActive ? 'New Session' : 'Start AI Interview'}</span>
            </button>

            {sessionActive && messages.length > 0 && (
              <button
                onClick={() => sendMessage('evaluate')}
                disabled={isLoading}
                className="px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-600 dark:text-amber-400 font-bold text-xs flex items-center gap-1.5 transition-all"
              >
                <Award className="w-3.5 h-3.5" />
                <span>End &amp; Feedback</span>
              </button>
            )}
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {sessionActive && (
          <div className="space-y-3">
            <div className="h-80 overflow-y-auto rounded-xl bg-slate-50 dark:bg-[#222831]/90 border border-slate-200 dark:border-white/10 p-4 space-y-3">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.role === 'assistant' && (
                    <div className="w-7 h-7 rounded-lg bg-[#76ABAE]/20 text-[#76ABAE] flex items-center justify-center shrink-0 mt-0.5">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}
                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                      m.role === 'user'
                        ? 'bg-[#76ABAE] text-[#222831] font-medium'
                        : 'bg-white dark:bg-[#31363F] text-slate-800 dark:text-[#EEEEEE] border border-slate-200 dark:border-white/10'
                    }`}
                  >
                    {m.content}
                  </div>
                  {m.role === 'user' && (
                    <div className="w-7 h-7 rounded-lg bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-white flex items-center justify-center shrink-0 mt-0.5">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Loader2 className="w-4 h-4 animate-spin text-[#76ABAE]" />
                  <span>Interviewer is thinking...</span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage('reply');
              }}
              className="flex gap-2"
            >
              <textarea
                rows={2}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage('reply');
                  }
                }}
                placeholder="Explain your approach, paste your code, or ask for a hint (Enter to send, Shift+Enter for newline)..."
                className="flex-1 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-white/10 px-3.5 py-2 text-xs text-slate-900 dark:text-[#EEEEEE] focus:outline-none focus:border-[#76ABAE] resize-none"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="px-4 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] disabled:opacity-50 text-[#222831] font-bold text-xs flex items-center gap-1.5 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send</span>
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Curated Problem Lists */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-[#EEEEEE] mb-3">
          Curated Problem Collections
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CURATED_LISTS.map((list) => (
            <div
              key={list.id}
              className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 p-5 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <BorderBeam
                size={140}
                duration={9}
                delay={0}
                borderWidth={1.5}
                colorFrom="#76ABAE"
                colorTo="#9ECDD0"
              />
              <div className="relative z-10">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#76ABAE]/15 text-[#76ABAE] uppercase tracking-wider mb-2 inline-block">
                  {list.problemsCount} Problems
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-[#EEEEEE] mb-1">
                  {list.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-[#EEEEEE]/70 mb-4 leading-relaxed">
                  {list.subtitle}
                </p>
                <div className="text-xs font-mono font-bold text-slate-400 mb-4">
                  {list.difficultySplit}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-700/50 flex items-center justify-between relative z-10">
                <div className="flex gap-1">
                  {list.tags.map((t) => (
                    <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#222831] text-slate-500">
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  to="/problems"
                  className="text-xs font-bold text-[#76ABAE] hover:underline flex items-center gap-1"
                >
                  <span>Practice</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Company Tracks */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-[#EEEEEE] mb-3">
          Company Specific Tracks (Click to Start AI Round)
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {COMPANY_TRACKS.map((track) => (
            <button
              key={track.name}
              type="button"
              onClick={() => startInterview(track.name, 'Data Structures & Algorithms')}
              className="relative overflow-hidden p-4 rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 hover:border-[#76ABAE]/50 shadow-sm text-center group transition-all"
            >
              <BorderBeam
                size={85}
                duration={7}
                delay={0}
                borderWidth={1.5}
                colorFrom="#76ABAE"
                colorTo="#9ECDD0"
              />
              <div className="w-10 h-10 mx-auto rounded-xl bg-slate-100 dark:bg-[#222831] font-black text-sm text-[#76ABAE] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform relative z-10">
                {track.icon}
              </div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-[#EEEEEE] group-hover:text-[#76ABAE] relative z-10">
                {track.name}
              </h4>
              <span className="text-[10px] text-slate-400 block mt-0.5 relative z-10">
                {track.count} Problems
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
