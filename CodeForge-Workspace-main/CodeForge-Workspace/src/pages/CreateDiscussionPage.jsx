import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Send, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function CreateDiscussionPage() {
  const navigate = useNavigate();
  const { currentUser } = useTheme();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Algorithms');
  const [tags, setTags] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError('Title and content are required.');
      return;
    }

    const newId = 'discuss-' + Date.now();
    const tagList = tags.split(',').map((t) => t.trim()).filter(Boolean);
    const authorName = currentUser?.fullName || currentUser?.username || 'You';
    const newPost = {
      id: newId,
      title: title.trim(),
      author: authorName,
      avatar: currentUser?.avatar || null,
      category,
      tags: tagList.length > 0 ? tagList : ['Discussion'],
      upvotes: 1,
      commentsCount: 0,
      views: 1,
      createdAt: 'Just now',
      snippet: content.trim().slice(0, 150) + (content.length > 150 ? '...' : ''),
      content: content.trim(),
    };

    try {
      const stored = JSON.parse(localStorage.getItem('codeforge_discussions') || '[]');
      localStorage.setItem('codeforge_discussions', JSON.stringify([newPost, ...stored]));
      localStorage.setItem(`codeforge_comments_${newId}`, JSON.stringify([]));
    } catch (err) {
      console.error('Failed to persist discussion to localStorage', err);
    }

    navigate(`/discuss/${newId}`);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#76ABAE]/20">
        <Link
          to="/discuss"
          className="text-xs font-semibold text-slate-500 hover:text-[#76ABAE] flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Discussions</span>
        </Link>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs font-bold">
          {error}
        </div>
      )}

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="relative overflow-hidden p-6 rounded-3xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm space-y-4 text-xs"
      >

        <div className="relative z-10 space-y-4">
          <div>
            <label className="font-bold text-slate-700 dark:text-[#EEEEEE] block mb-1">
              Discussion Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Optimal Approach for Sliding Window Maximum with Monotonic Deque"
              className="w-full p-3 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-[#76ABAE] text-slate-900 dark:text-[#EEEEEE]"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="font-bold text-slate-700 dark:text-[#EEEEEE] block mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-[#76ABAE] text-slate-900 dark:text-[#EEEEEE]"
              >
                <option value="Algorithms">Algorithms</option>
                <option value="Data Structures">Data Structures</option>
                <option value="Interview Prep">Interview Prep</option>
                <option value="Visualizer Lab">Visualizer Lab</option>
                <option value="System Design">System Design</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-slate-700 dark:text-[#EEEEEE] block mb-1">
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="e.g., Monotonic Queue, Sliding Window, O(N)"
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-[#76ABAE] text-slate-900 dark:text-[#EEEEEE]"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-700 dark:text-[#EEEEEE] block mb-1">
              Content (Markdown Supported)
            </label>
            <textarea
              rows={8}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Explain your approach, paste pseudocode, or pose your technical question…"
              className="w-full p-3 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-[#76ABAE] text-slate-900 dark:text-[#EEEEEE] font-mono text-xs leading-relaxed"
              required
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-bold text-xs flex items-center gap-2 shadow-sm transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Publish Discussion</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
