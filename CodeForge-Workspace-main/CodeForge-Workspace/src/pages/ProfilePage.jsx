import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import {
  User,
  Trophy,
  Flame,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles,
  ExternalLink,
  Github,
  Linkedin,
  MapPin,
  Mail,
  Camera,
  Edit3,
  X,
  Save,
  Upload,
  Trash2,
  Globe,
  Briefcase
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import DifficultyBadge from '../components/ui/DifficultyBadge';

export default function ProfilePage() {
  const { username } = useParams();
  const { currentUser, streak, updateUser, uploadAvatar } = useTheme();
  const location = useLocation();

  const fileInputRef = useRef(null);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    fullName: currentUser?.fullName || 'CodeForge Developer',
    username: currentUser?.username || (username || 'codeforge_dev'),
    title: currentUser?.title || 'Systems & Algorithms Engineer',
    bio: currentUser?.bio || 'Software Engineer focused on low-level system optimization, memory models, and distributed algorithms.',
    location: currentUser?.location || 'San Francisco, CA',
    github: currentUser?.github || 'https://github.com',
    linkedin: currentUser?.linkedin || 'https://linkedin.com',
    email: currentUser?.email || 'user@codeforge.dev',
    avatar: currentUser?.avatar || null,
  });

  // Keep form data synchronized when currentUser changes
  useEffect(() => {
    if (currentUser) {
      setFormData(prev => ({
        ...prev,
        fullName: currentUser.fullName || prev.fullName,
        username: currentUser.username || currentUser.fullName?.toLowerCase().replace(/\s+/g, '_') || prev.username,
        title: currentUser.title || prev.title,
        bio: currentUser.bio || prev.bio,
        location: currentUser.location || prev.location,
        github: currentUser.github || prev.github,
        linkedin: currentUser.linkedin || prev.linkedin,
        email: currentUser.email || prev.email,
        avatar: currentUser.avatar ?? prev.avatar,
      }));
    }
  }, [currentUser]);

  // Support ?edit=true parameter from dashboard or navbar
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('edit') === 'true') {
      setIsEditing(true);
    }
  }, [location.search]);

  const profileUser = {
    username: formData.username,
    fullName: formData.fullName,
    title: formData.title,
    email: formData.email,
    avatar: currentUser?.avatar || formData.avatar,
    rank: 'Top 8.4%',
    contestRating: currentUser?.contestRating || 1742,
    globalRank: currentUser?.globalRank || '#4,129',
    streak: streak || 0,
    location: formData.location,
    bio: formData.bio,
    github: formData.github,
    linkedin: formData.linkedin,
    solved: {
      total: currentUser?.solvedCount || 128,
      easy: 64,
      medium: 52,
      hard: 12,
    },
    visualizerLessonsCompleted: 9,
    badges: [
      { name: 'Algorithm Forge Master', tier: 'Gold', icon: '⚡' },
      { name: 'Memory Tracer 100%', tier: 'Silver', icon: '🧠' },
      { name: 'Contest Top 10%', tier: 'Gold', icon: '🏆' },
      { name: 'Consistent 14-Day Streak', tier: 'Bronze', icon: '🔥' },
    ],
  };

  // Handle Photo File Upload
  const handlePhotoSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert('Photo must be smaller than 5MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = async (event) => {
      const dataUrl = event.target.result;
      setFormData(prev => ({ ...prev, avatar: dataUrl }));
      try {
        const updated = await uploadAvatar(currentUser?._id, dataUrl);
        if (updated?.avatar) {
          setFormData(prev => ({ ...prev, avatar: updated.avatar }));
        }
      } catch (err) {
        console.error('Photo save error:', err);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = async () => {
    setFormData(prev => ({ ...prev, avatar: null }));
    try {
      await uploadAvatar(currentUser?._id, '');
    } catch (err) {
      console.error('Photo remove error:', err);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateUser(currentUser?._id, {
        fullName: formData.fullName,
        username: formData.username,
        title: formData.title,
        bio: formData.bio,
        location: formData.location,
        github: formData.github,
        linkedin: formData.linkedin,
        avatar: formData.avatar,
      });
      setIsEditing(false);
    } catch (err) {
      console.error('Failed to update profile:', err);
    } finally {
      setSaving(false);
    }
  };

  // Realistic 12-Month Activity Matrix (53 weeks spanning full past year)
  const activityData = useMemo(() => {
    const today = new Date();
    const currentDayOfWeek = today.getDay();
    const startDate = new Date(today);
    startDate.setDate(today.getDate() - (52 * 7 + currentDayOfWeek));

    let cur = new Date(startDate);
    const weeks = [];
    let totalSubmissions = 0;
    let activeDays = 0;

    for (let w = 0; w < 53; w++) {
      const days = [];
      let monthLabel = '';
      for (let d = 0; d < 7; d++) {
        const isFuture = cur > today;
        let count = 0;
        let level = 0;

        if (!isFuture) {
          const seed = Math.sin(w * 13 + d * 37) * 10;
          if (seed > 6.8) { count = Math.floor(seed) - 1; level = 4; }
          else if (seed > 3.8) { count = Math.floor(seed) - 1; level = 3; }
          else if (seed > 0.8) { count = 2; level = 2; }
          else if (seed > -2.2) { count = 1; level = 1; }
          else { count = 0; level = 0; }

          if (count > 0) {
            totalSubmissions += count;
            activeDays++;
          }
        }

        if (d === 0 && cur.getDate() <= 7) {
          monthLabel = cur.toLocaleString('default', { month: 'short' });
        }

        days.push({
          dateStr: cur.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          count,
          level: isFuture ? -1 : level,
          isFuture
        });

        cur.setDate(cur.getDate() + 1);
      }
      weeks.push({ days, monthLabel });
    }

    return { weeks, totalSubmissions, activeDays };
  }, []);

  const getHeatmapColor = (level) => {
    switch (level) {
      case 4: return 'bg-[#76ABAE] shadow-xs';
      case 3: return 'bg-[#76ABAE]/75';
      case 2: return 'bg-[#76ABAE]/50';
      case 1: return 'bg-[#76ABAE]/25';
      case -1: return 'opacity-0 pointer-events-none';
      default: return 'bg-slate-200/80 dark:bg-[#1E232B] hover:border-[#76ABAE]/40';
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Hidden File Input for Avatar */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handlePhotoSelect}
        accept="image/*"
        className="hidden"
      />

      {/* Profile Header Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm flex flex-col md:flex-row items-center md:items-start gap-6 relative overflow-hidden">
        
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#76ABAE]/5 rounded-full blur-3xl pointer-events-none" />

        {/* Avatar with Camera Trigger & Quick Upload Button */}
        <div className="flex flex-col items-center shrink-0">
          <div className="relative group">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-tr from-[#76ABAE] to-[#9ECDD0] text-[#222831] font-black text-4xl flex items-center justify-center shadow-lg shadow-[#76ABAE]/20 overflow-hidden border-2 border-white dark:border-[#31363F]">
              {profileUser.avatar ? (
                <img src={profileUser.avatar} alt={profileUser.fullName} className="w-full h-full object-cover" />
              ) : (
                (profileUser.fullName || 'C')[0].toUpperCase()
              )}
            </div>

            {/* Permanent Camera Upload Button on Corner */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="absolute -bottom-1 -right-1 p-2 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] shadow-lg transition-all hover:scale-110 border-2 border-white dark:border-[#31363F] cursor-pointer"
              title="Upload New Profile Photo"
            >
              <Camera className="w-4 h-4" />
            </button>

            {profileUser.avatar && (
              <button
                onClick={handleRemovePhoto}
                className="absolute -top-1.5 -right-1.5 p-1 rounded-full bg-rose-500 text-white hover:bg-rose-600 shadow-md transition-colors cursor-pointer"
                title="Remove Photo"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            onClick={() => fileInputRef.current?.click()}
            className="mt-2 text-[11px] font-bold text-[#76ABAE] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <Upload className="w-3 h-3" />
            <span>Change Photo</span>
          </button>
        </div>

        {/* User Info */}
        <div className="flex-1 text-center md:text-left space-y-2.5 w-full">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-[#EEEEEE]">
                  {profileUser.fullName}
                </h1>
                
                {/* Prominent High-Contrast Edit Profile Button */}
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-4 py-1.5 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-extrabold text-xs flex items-center gap-1.5 shadow-md transition-all hover:scale-105 cursor-pointer"
                  title="Edit Profile Details"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Profile</span>
                </button>
              </div>

              <div className="flex items-center justify-center md:justify-start gap-2 mt-1">
                <p className="text-xs font-mono font-bold text-[#76ABAE]">
                  @{profileUser.username}
                </p>
                {profileUser.title && (
                  <>
                    <span className="text-slate-400 text-xs">·</span>
                    <span className="text-xs text-slate-500 dark:text-[#EEEEEE]/60 font-medium">
                      {profileUser.title}
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-end gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-amber-500/15 text-amber-500 font-bold text-xs flex items-center gap-1.5 border border-amber-500/20">
                <Trophy className="w-3.5 h-3.5" />
                <span>Rating: {profileUser.contestRating}</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-[#76ABAE]/15 text-[#76ABAE] font-bold text-xs border border-[#76ABAE]/30">
                {profileUser.rank}
              </span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-[#EEEEEE]/80 max-w-2xl leading-relaxed">
            {profileUser.bio}
          </p>

          {/* Quick Action Badges to change details easily */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1">
            <button
              onClick={() => setIsEditing(true)}
              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#222831] dark:hover:bg-[#2c323b] text-slate-700 dark:text-[#EEEEEE] text-[11px] font-semibold border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Edit3 className="w-3 h-3 text-[#76ABAE]" />
              <span>Change Bio & Headline</span>
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#222831] dark:hover:bg-[#2c323b] text-slate-700 dark:text-[#EEEEEE] text-[11px] font-semibold border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Camera className="w-3 h-3 text-[#76ABAE]" />
              <span>Upload Picture</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2 text-xs text-slate-500 dark:text-[#EEEEEE]/60">
            {profileUser.location && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#76ABAE]" /> {profileUser.location}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-[#76ABAE]" /> {profileUser.email}
            </span>
            <span className="flex items-center gap-1 text-amber-500 font-bold">
              <Flame className="w-3.5 h-3.5 fill-amber-500" /> {profileUser.streak} Day Streak
            </span>

            {profileUser.github && (
              <a
                href={profileUser.github.startsWith('http') ? profileUser.github : `https://${profileUser.github}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-slate-600 dark:text-[#EEEEEE]/70 hover:text-[#76ABAE] transition-colors"
              >
                <Github className="w-3.5 h-3.5" /> GitHub
              </a>
            )}
            {profileUser.linkedin && (
              <a
                href={profileUser.linkedin.startsWith('http') ? profileUser.linkedin : `https://${profileUser.linkedin}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-slate-600 dark:text-[#EEEEEE]/70 hover:text-[#76ABAE] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" /> LinkedIn
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Grid: Solved Breakdown & Badges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Solved Problems Breakdown */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-[#EEEEEE] flex items-center justify-between">
            <span>Problems Solved</span>
            <span className="font-mono text-xs text-[#76ABAE] font-bold">{profileUser.solved.total} Solved</span>
          </h2>

          <div className="space-y-3 text-xs">
            {/* Easy */}
            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span className="text-emerald-500">Easy</span>
                <span className="font-mono text-slate-400">{profileUser.solved.easy} / 180</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 dark:bg-[#222831] overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full w-[35%]" />
              </div>
            </div>

            {/* Medium */}
            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span className="text-amber-500">Medium</span>
                <span className="font-mono text-slate-400">{profileUser.solved.medium} / 240</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 dark:bg-[#222831] overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full w-[22%]" />
              </div>
            </div>

            {/* Hard */}
            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span className="text-rose-500">Hard</span>
                <span className="font-mono text-slate-400">{profileUser.solved.hard} / 80</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 dark:bg-[#222831] overflow-hidden">
                <div className="h-full bg-rose-500 rounded-full w-[15%]" />
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-700/50 flex items-center justify-between text-xs">
            <span className="text-slate-400">Visualizer Progress:</span>
            <span className="font-bold text-[#76ABAE]">{profileUser.visualizerLessonsCompleted} / 12 Topics</span>
          </div>
        </div>

        {/* Badges and Achievements */}
        <div className="md:col-span-2 p-6 rounded-2xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-[#EEEEEE]">
            Badges & Achievements ({profileUser.badges.length})
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {profileUser.badges.map((b) => (
              <div
                key={b.name}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200/80 dark:border-slate-700/50 text-center space-y-1 hover:border-[#76ABAE]/40 transition-all group"
              >
                <span className="text-2xl block group-hover:scale-110 transition-transform">{b.icon}</span>
                <h4 className="text-xs font-bold text-slate-900 dark:text-[#EEEEEE] line-clamp-1">
                  {b.name}
                </h4>
                <span className="text-[10px] uppercase font-bold text-[#76ABAE]">
                  {b.tier} Tier
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 12-Month Activity Heatmap */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-[#EEEEEE] flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#76ABAE]" />
              <span>12-Month Activity Matrix</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-[#EEEEEE]/60 mt-0.5">
              <strong className="text-[#76ABAE] font-mono">{activityData.totalSubmissions}</strong> submissions in the last year • <strong className="text-slate-700 dark:text-slate-300 font-mono">{activityData.activeDays}</strong> active days • <strong className="text-amber-500 font-mono">{streak || 0}</strong> day streak
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400 self-start sm:self-auto">
            <span>Less</span>
            <div className="flex gap-1 items-center">
              <span className="w-2.5 h-2.5 rounded-xs bg-slate-200/80 dark:bg-[#1E232B]" />
              <span className="w-2.5 h-2.5 rounded-xs bg-[#76ABAE]/25" />
              <span className="w-2.5 h-2.5 rounded-xs bg-[#76ABAE]/50" />
              <span className="w-2.5 h-2.5 rounded-xs bg-[#76ABAE]/75" />
              <span className="w-2.5 h-2.5 rounded-xs bg-[#76ABAE]" />
            </div>
            <span>More</span>
          </div>
        </div>

        {/* Heatmap Grid with Weekdays and Month labels spanning 100% width */}
        <div className="overflow-x-auto pb-2 scrollbar-none">
          <div className="min-w-[760px] w-full flex flex-col gap-1.5">
            {/* Months Header Row */}
            <div className="flex text-[10px] font-mono text-slate-400 pl-7">
              {activityData.weeks.map((wk, i) => (
                <div key={i} className="flex-1 text-left overflow-visible">
                  {wk.monthLabel ? (
                    <span className="font-semibold text-slate-600 dark:text-slate-400">
                      {wk.monthLabel}
                    </span>
                  ) : null}
                </div>
              ))}
            </div>

            {/* Matrix Body: Left Days of Week + 53 Week Columns */}
            <div className="flex gap-1.5 items-center w-full">
              {/* Day of week labels */}
              <div className="flex flex-col justify-between h-[106px] text-[9px] font-mono text-slate-400 select-none w-6 shrink-0 text-right pr-1">
                <span></span>
                <span>Mon</span>
                <span></span>
                <span>Wed</span>
                <span></span>
                <span>Fri</span>
                <span></span>
              </div>

              {/* 53 Columns spanning full width */}
              <div className="flex gap-1 sm:gap-1.5 flex-1 w-full">
                {activityData.weeks.map((wk, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1 sm:gap-1.5 flex-1 min-w-[10px]">
                    {wk.days.map((day, dIdx) => (
                      <div
                        key={dIdx}
                        className={`w-full aspect-square rounded-[2px] transition-all duration-150 hover:scale-125 hover:z-20 border border-transparent cursor-pointer ${getHeatmapColor(day.level)}`}
                        title={day.isFuture ? '' : `${day.count === 0 ? 'No' : day.count} submissions on ${day.dateStr}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Edit Profile Modal ── */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="w-full max-w-xl rounded-3xl bg-white dark:bg-[#31363F] border border-slate-200 dark:border-[#76ABAE]/30 p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
              <h2 className="text-lg font-bold text-slate-900 dark:text-[#EEEEEE] flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-[#76ABAE]" />
                <span>Edit Profile Details</span>
              </h2>
              <button
                onClick={() => setIsEditing(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
              {/* Photo Section in Modal */}
              <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700/60">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#76ABAE] to-[#9ECDD0] text-[#222831] font-black text-xl flex items-center justify-center shrink-0 overflow-hidden">
                  {formData.avatar ? (
                    <img src={formData.avatar} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    (formData.fullName || 'U')[0].toUpperCase()
                  )}
                </div>
                <div className="space-y-1.5 flex-1">
                  <p className="font-bold text-slate-800 dark:text-[#EEEEEE]">Profile Photo</p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3 py-1.5 rounded-lg bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-bold text-xs flex items-center gap-1.5 transition-colors shadow-xs"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload New Photo</span>
                    </button>
                    {formData.avatar && (
                      <button
                        type="button"
                        onClick={handleRemovePhoto}
                        className="px-2.5 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 font-semibold text-xs transition-colors"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Name & Username Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-[#EEEEEE] outline-none focus:border-[#76ABAE]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Username / Handle *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value.toLowerCase().replace(/\s+/g, '_') })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-[#EEEEEE] outline-none focus:border-[#76ABAE]"
                  />
                </div>
              </div>

              {/* Professional Title & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Professional Headline
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Distributed Systems Engineer"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-[#EEEEEE] outline-none focus:border-[#76ABAE]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Seattle, WA"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-[#EEEEEE] outline-none focus:border-[#76ABAE]"
                  />
                </div>
              </div>

              {/* Bio */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  Bio / About Me
                </label>
                <textarea
                  rows={3}
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Share your coding interests, algorithm focus areas, or goals..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-[#EEEEEE] outline-none focus:border-[#76ABAE] resize-none"
                />
              </div>

              {/* Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1">
                    <Github className="w-3 h-3 text-[#76ABAE]" />
                    <span>GitHub URL</span>
                  </label>
                  <input
                    type="text"
                    placeholder="https://github.com/yourhandle"
                    value={formData.github}
                    onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-[#EEEEEE] outline-none focus:border-[#76ABAE]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1">
                    <Linkedin className="w-3 h-3 text-[#76ABAE]" />
                    <span>LinkedIn URL</span>
                  </label>
                  <input
                    type="text"
                    placeholder="https://linkedin.com/in/yourhandle"
                    value={formData.linkedin}
                    onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-[#EEEEEE] outline-none focus:border-[#76ABAE]"
                  />
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#222831] text-slate-600 dark:text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-bold flex items-center gap-1.5 shadow-sm transition-all disabled:opacity-50"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{saving ? 'Saving...' : 'Save Changes'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}