import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Terminal,
  Compass,
  Trophy,
  MessageSquare,
  Briefcase,
  User,
  LayoutDashboard,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  Flame
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { SunMoonThemeToggle } from './ui/sun-moon-theme-toggle';
import { BorderBeam } from './ui/border-beam';


export function CodeForgeLogo({ size = 42, className = "" }) {
  return (
    <div className={`flex items-center gap-1 select-none ${className}`}>
      <span className="relative isolate flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#76ABAE]/35 bg-white/70 dark:bg-[#31363F]/70 shadow-sm">
        <img
          src="/codeforge-icon.png"
          alt="CodeForge"
          style={{ width: size * 0.95, height: size * 0.95, transform: 'translateY(-2px)' }}
          className="object-cover drop-shadow-md transition-transform hover:scale-105"
        />
        <BorderBeam size={36} duration={7} borderWidth={1.5} />
      </span>
      <span
        style={{ fontFamily: "var(--fd), 'Instrument Serif', Georgia, serif", fontSize: 17, fontWeight: 400 }}
        className="text-slate-900 dark:text-[#EEEEEE] tracking-tight leading-none"
      >
        CodeForge
      </span>
    </div>
  );
}

export default function CodeForgeNavbar() {
  const { darkMode, toggleDarkMode, currentUser, logout, streak } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { name: 'Problems', path: '/problems', icon: Terminal },
    { name: 'Visualizer', path: '/visualizer', icon: Sparkles, badge: 'Lab' },
    { name: 'Explore', path: '/explore', icon: Compass },
    { name: 'Contests', path: '/contests', icon: Trophy },
    { name: 'Discuss', path: '/discuss', icon: MessageSquare },
    { name: 'Interview', path: '/interview', icon: Briefcase },
  ];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  }, [location.pathname]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-3 z-50 w-full px-3 sm:px-6 pointer-events-none transition-all duration-300">
      <div className="max-w-6xl mx-auto pointer-events-auto rounded-full backdrop-blur-2xl bg-white/80 dark:bg-[#222831]/85 border border-white/80 dark:border-[#76ABAE]/20 shadow-[0_10px_35px_rgba(0,0,0,0.08),0_1px_3px_rgba(0,0,0,0.05)] dark:shadow-[0_16px_45px_rgba(0,0,0,0.5)] px-3.5 sm:px-5 py-2 flex items-center justify-between gap-3 relative">
        {/* Specular glass reflection highlight */}
        <div className="absolute inset-0 rounded-full pointer-events-none border border-white/60 dark:border-white/10 shadow-[inset_1px_1px_2px_rgba(255,255,255,0.7),inset_-1px_-1px_2px_rgba(0,0,0,0.04)] dark:shadow-[inset_1px_1px_1px_rgba(255,255,255,0.12)]" />

        {/* Brand / Logo (matching website font) */}
        <Link to="/" className="shrink-0 group relative z-10">
          <CodeForgeLogo size={40} />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 relative z-10">
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `relative px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-150 flex items-center gap-1.5 ${
                    isActive
                      ? 'text-[#76ABAE] bg-[#76ABAE]/15 border border-[#76ABAE]/30 shadow-xs'
                      : 'text-slate-600 dark:text-[#EEEEEE]/75 hover:text-slate-900 dark:hover:text-[#EEEEEE] hover:bg-slate-100/80 dark:hover:bg-[#31363F]/50'
                  }`
                }
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{item.name}</span>
                {item.badge && (
                  <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-[#76ABAE] text-[#222831] leading-none">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Controls: Streak, Animated Theme Toggle & User Menu */}
        <div className="flex items-center gap-2 sm:gap-2.5 relative z-10">
          {/* Daily streak indicator */}
          <div className="hidden sm:flex items-center gap-1 px-2 py-1 text-xs font-bold text-slate-700 dark:text-[#EEEEEE]" title={`${streak} Day Streak`}>
            <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
            <span>{streak}</span>
          </div>

                    {/* ChatGPT-style Clean Minimal Theme Toggle */}
          <SunMoonThemeToggle
            theme={darkMode ? 'dark' : 'light'}
            syncDocument={false}
            duration={1200}
            size={36}
            onThemeChange={toggleDarkMode}
            className="border-slate-200/80 dark:border-white/10"
          />

          {/* User Profile / Menu Dropdown */}
          {currentUser ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 p-1 pl-1.5 pr-2 rounded-full border border-slate-200/80 dark:border-[#76ABAE]/30 hover:border-[#76ABAE]/60 hover:bg-slate-100/70 dark:hover:bg-[#31363F]/60 transition-all cursor-pointer"
                aria-expanded={userDropdownOpen}
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#76ABAE] to-[#9ECDD0] text-[#222831] font-bold flex items-center justify-center text-xs overflow-hidden shrink-0">
                  {currentUser.avatar ? (
                    <img src={currentUser.avatar} alt={currentUser.fullName} className="w-full h-full object-cover" />
                  ) : (
                    (currentUser.fullName || currentUser.email || 'U')[0].toUpperCase()
                  )}
                </div>
                <span className="hidden md:block text-xs font-semibold text-slate-800 dark:text-[#EEEEEE] max-w-[90px] truncate">
                  {currentUser.fullName || currentUser.email?.split('@')[0]}
                </span>
                <ChevronDown className="w-3 h-3 text-slate-400 dark:text-[#EEEEEE]/50" />
              </button>

              {/* Dropdown Menu */}
              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white/95 dark:bg-[#31363F]/95 backdrop-blur-2xl border border-slate-200/80 dark:border-[#76ABAE]/30 shadow-xl shadow-black/10 dark:shadow-black/50 py-2 z-50">
                  <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700/60">
                    <p className="text-xs font-bold text-slate-900 dark:text-[#EEEEEE] truncate">
                      {currentUser.fullName || 'CodeForge Engineer'}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-[#EEEEEE]/50 truncate">
                      {currentUser.email}
                    </p>
                  </div>

                  <div className="py-1">
                    <Link
                      to="/profile"
                      className="flex items-center justify-between px-4 py-2 text-xs font-semibold text-slate-700 dark:text-[#EEEEEE]/90 hover:text-[#76ABAE] hover:bg-slate-50 dark:hover:bg-[#222831]/50 transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <User className="w-4 h-4 text-[#76ABAE]" />
                        <span>My Profile</span>
                      </div>
                      <span className="text-[10px] font-bold text-[#76ABAE] bg-[#76ABAE]/15 px-1.5 py-0.5 rounded">Edit</span>
                    </Link>
                    <Link
                      to="/dashboard"
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-[#EEEEEE]/80 hover:text-[#76ABAE] hover:bg-slate-50 dark:hover:bg-[#222831]/50"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      <span>Dashboard</span>
                    </Link>
                    <Link
                      to="/settings"
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-[#EEEEEE]/80 hover:text-[#76ABAE] hover:bg-slate-50 dark:hover:bg-[#222831]/50"
                    >
                      <Settings className="w-4 h-4" />
                      <span>Settings</span>
                    </Link>
                  </div>

                  <div className="border-t border-slate-100 dark:border-slate-700/60 pt-1">
                    <Link
                      to="/payment?plan=pro"
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-[#76ABAE] hover:bg-slate-50 dark:hover:bg-[#222831]/60"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Upgrade to Forge Pro</span>
                    </Link>
                    <Link
                      to="/transactions"
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-[#EEEEEE] hover:bg-slate-50 dark:hover:bg-[#222831]/60"
                    >
                      <Briefcase className="w-4 h-4" />
                      <span>Transactions</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 text-left cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Log Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <Link
                to="/login"
                className="px-3 py-1 rounded-full text-xs font-semibold text-slate-700 dark:text-[#EEEEEE] hover:bg-slate-100 dark:hover:bg-[#31363F] transition-all"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="px-3.5 py-1 rounded-full text-xs font-bold text-[#222831] bg-[#76ABAE] hover:bg-[#68989b] shadow-xs transition-all"
              >
                Register
              </Link>
            </div>
          )}

          {/* Mobile Drawer Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 rounded-full text-slate-600 dark:text-[#EEEEEE] hover:bg-slate-100 dark:hover:bg-[#31363F] cursor-pointer"
            aria-label="Toggle navigation drawer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden pointer-events-auto max-w-6xl mx-auto mt-2 rounded-3xl border border-slate-200/80 dark:border-[#76ABAE]/20 bg-white/95 dark:bg-[#222831]/95 backdrop-blur-2xl px-4 pt-3 pb-5 space-y-2 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <div className="pb-2 border-b border-slate-100 dark:border-[#31363F] flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-[#EEEEEE]/40">
              Navigation
            </span>
            {currentUser && (
              <span className="text-xs font-semibold text-[#76ABAE]">
                Signed in as {currentUser.fullName || currentUser.email}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-[#76ABAE]/20 text-[#76ABAE] border border-[#76ABAE]/30'
                        : 'text-slate-700 dark:text-[#EEEEEE]/80 hover:bg-slate-100 dark:hover:bg-[#31363F]'
                    }`
                  }
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.name}</span>
                  {item.badge && (
                    <span className="text-[9px] font-bold px-1 rounded bg-[#76ABAE] text-[#222831]">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </div>

          {currentUser && (
            <div className="pt-2 border-t border-slate-100 dark:border-[#31363F] space-y-1">
              <Link
                to="/profile"
                className="flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-[#EEEEEE] hover:bg-slate-100 dark:hover:bg-[#31363F]"
              >
                <div className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-[#76ABAE]" />
                  <span>My Profile</span>
                </div>
                <span className="text-[10px] font-bold text-[#76ABAE] bg-[#76ABAE]/15 px-1.5 py-0.5 rounded">Edit</span>
              </Link>
              <Link
                to="/dashboard"
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-[#EEEEEE] hover:bg-slate-100 dark:hover:bg-[#31363F]"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-[#76ABAE]" />
                <span>Dashboard Overview</span>
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Log Out</span>
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
