import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ThumbsUp,
  MessageSquare,
  ChevronRight,
  ArrowLeft,
  Send,
  Edit3,
  Check,
  X,
  Trash2,
  Share2,
  Sparkles
} from 'lucide-react';
import { MOCK_DISCUSSIONS } from './DiscussPage';
import { useTheme } from '../context/ThemeContext';

const DEFAULT_COMMENTS = {
  'optimal-two-sum-patterns': [
    {
      id: 101,
      author: 'cache_architect',
      time: '3 hours ago',
      text: 'Excellent breakdown. On high-throughput streaming systems, an array sorted in advance allows L1 data cache prefetching with 0% hash collision overhead. The two-pointer approach also requires 0 auxiliary heap allocation.',
      upvotes: 24,
      isOwn: false,
      isEdited: false
    },
    {
      id: 102,
      author: 'dev_alex_2026',
      time: '2 hours ago',
      text: 'One important edge case to consider: duplicate target values. If using HashMap, remember to store indices in a list or check before overwrite. In two pointers, duplicates naturally sort adjacent!',
      upvotes: 11,
      isOwn: false,
      isEdited: false
    },
    {
      id: 103,
      author: 'systems_engineer',
      time: '1 hour ago',
      text: 'In C++ and Rust benchmarks, two-pointer with `std::sort` was ~3.2x faster than `std::unordered_map` for N <= 50,000 because of memory locality.',
      upvotes: 18,
      isOwn: false,
      isEdited: false
    }
  ],
  'dijkstra-vs-bfs-visualizer': [
    {
      id: 201,
      author: 'graph_master',
      time: '5 hours ago',
      text: 'Great demonstration in the visualizer! Dijkstra assumes greedy optimal sub-paths cannot be decreased by future edges. With negative edges, this fundamental invariant is broken.',
      upvotes: 19,
      isOwn: false,
      isEdited: false
    },
    {
      id: 202,
      author: 'dijkstra_fan',
      time: '3 hours ago',
      text: 'For negative edge weights without negative cycles, Bellman-Ford O(V*E) or SPFA is required. If a negative cycle exists, distance goes to -infinity.',
      upvotes: 9,
      isOwn: false,
      isEdited: false
    }
  ],
  'faang-system-interview-questions-2026': [
    {
      id: 301,
      author: 'faang_prep_lead',
      time: '1 day ago',
      text: 'Can confirm 100%. In my Google L5 loop last month, 2 of 4 coding rounds were monotonic queue and 2-D DP interval problems. Focus heavily on state transitions!',
      upvotes: 42,
      isOwn: false,
      isEdited: false
    },
    {
      id: 302,
      author: 'code_crusher',
      time: '18 hours ago',
      text: 'Could you share the specific monotonic stack template you used? Especially for Next Greater Element variations?',
      upvotes: 14,
      isOwn: false,
      isEdited: false
    }
  ]
};

export default function DiscussDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useTheme();

  const getAuthorName = (author) => {
    if (!author) return 'Anonymous';
    if (typeof author === 'string') return author;
    if (typeof author === 'object') {
      return author.fullName || author.name || author.username || author.email || 'Anonymous';
    }
    return String(author);
  };

  // Load discussion from localStorage or default mocks
  const [discussion, setDiscussion] = useState(() => {
    try {
      const saved = localStorage.getItem('codeforge_discussions');
      if (saved) {
        const list = JSON.parse(saved);
        const found = list.find((d) => String(d.id) === String(id));
        if (found) return found;
      }
    } catch (_) {}
    return MOCK_DISCUSSIONS.find((d) => String(d.id) === String(id)) || MOCK_DISCUSSIONS[0];
  });

  const [likedDiscussions, setLikedDiscussions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('codeforge_liked_discussions') || '{}');
    } catch {
      return {};
    }
  });

  const [upvotes, setUpvotes] = useState(discussion.upvotes || 0);
  const hasUpvoted = Boolean(likedDiscussions[id]);

  const [likedComments, setLikedComments] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(`codeforge_liked_comments_${id}`) || '{}');
    } catch {
      return {};
    }
  });

  // Discussion Post Editing State
  const [isEditingPost, setIsEditingPost] = useState(false);
  const [postTitle, setPostTitle] = useState(discussion.title);
  const [postContent, setPostContent] = useState(discussion.content || discussion.snippet || '');

  // Comments State (Persisted in localStorage per discussion)
  const [comments, setComments] = useState(() => {
    const storageKey = `codeforge_comments_${id || 'default'}`;
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) return JSON.parse(saved);
    } catch (_) {}
    return DEFAULT_COMMENTS[id] || [
      {
        id: 1,
        author: 'pointer_guru',
        time: '2 hours ago',
        text: 'Excellent point about cache locality. In modern x86 architectures, contiguous memory traversal gives peak throughput.',
        upvotes: 14,
        isOwn: false,
        isEdited: false
      },
      {
        id: 2,
        author: 'junior_dev_dan',
        time: '1 hour ago',
        text: 'Could you explain why the two-pointer technique avoids extra allocations?',
        upvotes: 5,
        isOwn: false,
        isEdited: false
      }
    ];
  });

  // New Reply State
  const [replyText, setReplyText] = useState('');

  // Comment Editing State
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editCommentText, setEditCommentText] = useState('');

  // Check if current user owns this post
  const authorName = getAuthorName(discussion.author);
  const isPostOwner = Boolean(
    discussion.isOwn ||
    authorName === (currentUser?.fullName || 'You') ||
    authorName === 'You'
  );

  // Save comments to localStorage
  const saveComments = (newComments) => {
    setComments(newComments);
    const storageKey = `codeforge_comments_${id || 'default'}`;
    try {
      localStorage.setItem(storageKey, JSON.stringify(newComments));
    } catch (e) {
      console.warn('Could not save comments to localStorage', e);
    }

    // Also update discussion commentsCount
    try {
      const savedDisc = localStorage.getItem('codeforge_discussions');
      if (savedDisc) {
        const list = JSON.parse(savedDisc);
        const updatedList = list.map(d =>
          String(d.id) === String(id) ? { ...d, commentsCount: newComments.length } : d
        );
        localStorage.setItem('codeforge_discussions', JSON.stringify(updatedList));
      }
    } catch (_) {}
  };

  const handleUpvote = () => {
    const nextLiked = !hasUpvoted;
    const nextCount = nextLiked ? upvotes + 1 : Math.max(0, upvotes - 1);
    setUpvotes(nextCount);

    const updatedLiked = { ...likedDiscussions, [id]: nextLiked };
    setLikedDiscussions(updatedLiked);
    localStorage.setItem('codeforge_liked_discussions', JSON.stringify(updatedLiked));

    try {
      const savedDisc = localStorage.getItem('codeforge_discussions');
      if (savedDisc) {
        const list = JSON.parse(savedDisc);
        const updated = list.map(d => String(d.id) === String(id) ? { ...d, upvotes: nextCount } : d);
        localStorage.setItem('codeforge_discussions', JSON.stringify(updated));
      }
    } catch (_) {}
  };

  const handleDeletePost = () => {
    if (window.confirm('Are you sure you want to delete this discussion post? This cannot be undone.')) {
      try {
        const saved = localStorage.getItem('codeforge_discussions');
        if (saved) {
          const list = JSON.parse(saved);
          const filtered = list.filter(d => String(d.id) !== String(id));
          localStorage.setItem('codeforge_discussions', JSON.stringify(filtered));
        }
        localStorage.removeItem(`codeforge_comments_${id}`);
        localStorage.removeItem(`codeforge_liked_comments_${id}`);
      } catch (e) {
        console.error('Error deleting discussion:', e);
      }
      navigate('/discuss');
    }
  };

  const handleLikeComment = (commentId) => {
    const isCurrentlyLiked = Boolean(likedComments[commentId]);
    const updatedLiked = { ...likedComments, [commentId]: !isCurrentlyLiked };
    setLikedComments(updatedLiked);
    localStorage.setItem(`codeforge_liked_comments_${id}`, JSON.stringify(updatedLiked));

    const updated = comments.map(c => {
      if (c.id === commentId) {
        const delta = isCurrentlyLiked ? -1 : 1;
        return { ...c, upvotes: Math.max(0, (c.upvotes || 0) + delta) };
      }
      return c;
    });
    saveComments(updated);
  };

  // Save edited discussion post
  const handleSavePost = () => {
    if (!postTitle.trim() || !postContent.trim()) return;
    const updated = {
      ...discussion,
      title: postTitle.trim(),
      snippet: postContent.trim().slice(0, 160) + (postContent.length > 160 ? '…' : ''),
      content: postContent.trim(),
      isEdited: true
    };
    setDiscussion(updated);
    setIsEditingPost(false);

    try {
      const savedDisc = localStorage.getItem('codeforge_discussions');
      const list = savedDisc ? JSON.parse(savedDisc) : [...MOCK_DISCUSSIONS];
      const idx = list.findIndex(d => String(d.id) === String(id));
      if (idx !== -1) {
        list[idx] = updated;
      } else {
        list.push(updated);
      }
      localStorage.setItem('codeforge_discussions', JSON.stringify(list));
    } catch (e) {
      console.warn('Could not update discussion in localStorage', e);
    }
  };

  // Add new comment
  const handleAddReply = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    const newComment = {
      id: Date.now(),
      author: currentUser?.fullName || 'You',
      time: 'Just now',
      text: replyText.trim(),
      upvotes: 0,
      isOwn: true,
      isEdited: false
    };

    saveComments([...comments, newComment]);
    setReplyText('');
  };

  // Start editing comment
  const handleStartEditComment = (comment) => {
    setEditingCommentId(comment.id);
    setEditCommentText(comment.text);
  };

  // Save edited comment
  const handleSaveEditComment = (commentId) => {
    if (!editCommentText.trim()) return;
    const updated = comments.map(c =>
      c.id === commentId ? { ...c, text: editCommentText.trim(), isEdited: true } : c
    );
    saveComments(updated);
    setEditingCommentId(null);
    setEditCommentText('');
  };

  // Cancel comment editing
  const handleCancelEditComment = () => {
    setEditingCommentId(null);
    setEditCommentText('');
  };

  // Delete comment
  const handleDeleteComment = (commentId) => {
    const updated = comments.filter(c => c.id !== commentId);
    saveComments(updated);
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#76ABAE]/20 text-xs">
        <div className="flex items-center gap-2 text-slate-500 dark:text-[#EEEEEE]/60">
          <Link to="/discuss" className="hover:text-[#76ABAE] transition-colors">
            Discuss
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-slate-900 dark:text-[#EEEEEE] truncate max-w-sm">
            {discussion.title}
          </span>
        </div>

        <Link
          to="/discuss"
          className="text-xs font-semibold text-[#76ABAE] hover:underline flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Discussions</span>
        </Link>
      </div>

      {/* Main Discussion Post Card */}
      <div className="relative overflow-hidden p-6 rounded-3xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm space-y-4">

        <div className="relative z-10">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="px-2.5 py-0.5 rounded-full bg-[#76ABAE]/15 text-[#76ABAE] font-bold text-[10px] uppercase">
                {discussion.category}
              </span>
              <span>•</span>
              <span>
                Posted by <strong className="text-slate-800 dark:text-[#EEEEEE]">{authorName}</strong>
              </span>
              {isPostOwner && (
                <span className="px-2 py-0.2 rounded bg-[#76ABAE]/20 text-[#76ABAE] text-[10px] font-bold">
                  You
                </span>
              )}
              <span>•</span>
              <span>{discussion.createdAt}</span>
              {discussion.isEdited && (
                <span className="text-[10px] text-slate-400 italic font-medium">(edited)</span>
              )}
            </div>

            <div className="flex items-center flex-wrap gap-2">
              {isPostOwner && !isEditingPost && (
                <>
                  <button
                    onClick={() => setIsEditingPost(true)}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#76ABAE] text-slate-700 dark:text-[#EEEEEE] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                    title="Edit discussion content"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[#76ABAE]" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={handleDeletePost}
                    className="px-3 py-1.5 rounded-xl border border-rose-500/30 hover:bg-rose-500/10 text-rose-500 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                    title="Delete discussion post"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </>
              )}

              {/* Comment Button on Post */}
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('reply-textarea');
                  if (el) {
                    el.focus();
                    el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#76ABAE] text-slate-700 dark:text-[#EEEEEE] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Jump to reply"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#76ABAE]" />
                <span>{comments.length}</span>
              </button>

              {/* Upvote / Like Button on Post */}
              <button
                type="button"
                onClick={handleUpvote}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  hasUpvoted
                    ? 'bg-[#76ABAE] text-[#222831] border-[#76ABAE] shadow-xs'
                    : 'border-slate-200 dark:border-slate-700 hover:border-[#76ABAE] text-slate-700 dark:text-[#EEEEEE] hover:bg-[#76ABAE]/10'
                }`}
                title={hasUpvoted ? 'Unlike discussion' : 'Like discussion'}
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>{upvotes}</span>
              </button>
            </div>
          </div>

          {isEditingPost ? (
            /* In-place Post Editor */
            <div className="space-y-3 pt-2">
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={postTitle}
                  onChange={(e) => setPostTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl text-sm font-bold bg-slate-50 dark:bg-[#222831] border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-[#EEEEEE] focus:border-[#76ABAE] outline-none"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
                  Content
                </label>
                <textarea
                  rows={5}
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  className="w-full p-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#222831] border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-[#EEEEEE] focus:border-[#76ABAE] outline-none leading-relaxed"
                />
              </div>
              <div className="flex justify-end gap-2 pt-1">
                <button
                  onClick={() => setIsEditingPost(false)}
                  className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSavePost}
                  className="px-4 py-1.5 rounded-xl bg-[#76ABAE] text-[#222831] text-xs font-bold hover:bg-[#68989b] shadow-xs cursor-pointer flex items-center gap-1"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Save Post</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#EEEEEE] mb-3">
                {discussion.title}
              </h1>

              <div className="text-xs sm:text-sm text-slate-700 dark:text-[#EEEEEE]/85 space-y-3 leading-relaxed">
                <p>{discussion.content || discussion.snippet}</p>
                <p>
                  When benchmarking in high-throughput environments, allocating hash buckets causes random memory jumps across the heap. If our array is already sorted or can be sorted in place, contiguous two-pointer traversal exhibits nearly zero CPU cache line misses.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3">
                {(discussion.tags || []).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#222831] text-[10px] text-slate-500 dark:text-slate-400 font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Reply Submission Box */}
      <form
        onSubmit={handleAddReply}
        className="relative overflow-hidden p-4 rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm space-y-3"
      >

        <div className="relative z-10">
          <label className="text-xs font-bold text-slate-700 dark:text-[#EEEEEE] block mb-1">
            Write a Reply
          </label>
          <textarea
            rows={3}
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            id="reply-textarea"
            placeholder="Share your analysis, solution complexity, or question…"
            className="w-full p-3 rounded-xl text-xs bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-[#76ABAE] text-slate-900 dark:text-[#EEEEEE] leading-relaxed"
            required
          />
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Post Reply</span>
            </button>
          </div>
        </div>
      </form>

      {/* Threaded Comments & Replies List */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900 dark:text-[#EEEEEE] flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-[#76ABAE]" />
          <span>Community Replies ({comments.length})</span>
        </h3>

        {comments.map((c) => (
          <div
            key={c.id}
            className="relative overflow-hidden p-4 rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm space-y-2 text-xs"
          >

            <div className="relative z-10">
              <div className="flex items-center justify-between text-slate-400 mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#76ABAE] to-[#9ECDD0] text-[#222831] font-bold flex items-center justify-center text-[10px]">
                    {(c.author || 'U')[0].toUpperCase()}
                  </div>
                  <span className="font-bold text-slate-800 dark:text-[#EEEEEE]">{c.author}</span>
                  {c.isOwn && (
                    <span className="px-1.5 py-0.2 rounded bg-[#76ABAE]/15 text-[#76ABAE] text-[10px] font-bold">
                      You
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span>{c.time}</span>
                  {c.isEdited && (
                    <span className="text-[10px] text-slate-400 italic font-medium">(edited)</span>
                  )}
                  {/* Like Button on Comment */}
                  <button
                    type="button"
                    onClick={() => handleLikeComment(c.id)}
                    className={`px-2 py-0.5 rounded-lg border text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer ${
                      likedComments[c.id]
                        ? 'bg-[#76ABAE] text-[#222831] border-[#76ABAE]'
                        : 'border-slate-200 dark:border-slate-700 hover:border-[#76ABAE] text-slate-500 dark:text-slate-400 hover:bg-[#76ABAE]/10'
                    }`}
                    title={likedComments[c.id] ? 'Unlike reply' : 'Like reply'}
                  >
                    <ThumbsUp className="w-3 h-3" />
                    <span>{c.upvotes || 0}</span>
                  </button>
                  {c.isOwn && editingCommentId !== c.id && (
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleStartEditComment(c)}
                        className="p-1 rounded hover:bg-slate-100 dark:hover:bg-[#222831] text-slate-400 hover:text-[#76ABAE] transition-colors cursor-pointer"
                        title="Edit comment"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteComment(c.id)}
                        className="p-1 rounded hover:bg-rose-50 dark:hover:bg-rose-950/20 text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                        title="Delete comment"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {editingCommentId === c.id ? (
                /* In-place Comment Editor */
                <div className="space-y-2 pt-1">
                  <textarea
                    rows={2}
                    value={editCommentText}
                    onChange={(e) => setEditCommentText(e.target.value)}
                    className="w-full p-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#222831] border border-slate-300 dark:border-slate-600 focus:outline-none focus:border-[#76ABAE] text-slate-900 dark:text-[#EEEEEE]"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={handleCancelEditComment}
                      className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                      <span>Cancel</span>
                    </button>
                    <button
                      onClick={() => handleSaveEditComment(c.id)}
                      className="px-3 py-1 rounded-lg bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] text-xs font-bold flex items-center gap-1 shadow-xs cursor-pointer"
                    >
                      <Check className="w-3 h-3" />
                      <span>Save</span>
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-slate-700 dark:text-[#EEEEEE]/85 leading-relaxed whitespace-pre-wrap">
                  {c.text}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
