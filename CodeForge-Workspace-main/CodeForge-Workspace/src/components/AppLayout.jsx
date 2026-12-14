import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import CodeForgeNavbar from './CodeForgeNavbar';
import ErrorBoundary from './ErrorBoundary';

export default function AppLayout({ fullWidth = false }) {
  const location = useLocation();
  // Problem detail pages and visualizer player should occupy the full screen
  const isWorkspace = fullWidth || location.pathname.startsWith('/problems/') || location.pathname.startsWith('/visualizer/');

  return (
    <div className="min-h-screen flex flex-col bg-[#F0F2F5] dark:bg-[#222831] text-slate-900 dark:text-[#EEEEEE] transition-colors duration-300">
      <CodeForgeNavbar />

      <main className={`flex-1 w-full ${isWorkspace ? 'w-full max-w-none px-2 sm:px-4 py-1' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-6 pb-12'}`}>
        <ErrorBoundary key={location.pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>

      {!isWorkspace && (
        <footer className="border-t border-slate-200 dark:border-[#76ABAE]/15 bg-white/50 dark:bg-[#1f242c]/50 py-6 text-center text-xs text-slate-500 dark:text-[#EEEEEE]/40">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span>© 2026 CodeForge Platform — Where great engineers get forged.</span>
            <div className="flex items-center gap-4">
              <span>Memory Visualizer v1.0</span>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
