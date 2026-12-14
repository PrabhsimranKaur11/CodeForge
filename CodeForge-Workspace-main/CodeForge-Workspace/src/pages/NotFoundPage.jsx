import React from 'react';
import { Link } from 'react-router-dom';
import { Terminal, Home, ArrowLeft } from 'lucide-react';
import { CodeForgeLogo } from '../components/CodeForgeNavbar';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F0F2F5] dark:bg-[#222831] text-slate-900 dark:text-[#EEEEEE] px-4 transition-colors">
      <div className="text-center max-w-md mx-auto">
        <div className="flex justify-center mb-6">
          <CodeForgeLogo size={36} />
        </div>

        <div className="relative mb-6">
          <span className="text-8xl sm:text-9xl font-black text-slate-300 dark:text-[#31363F] select-none tracking-widest font-mono">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="px-3 py-1 rounded-full bg-[#76ABAE]/20 border border-[#76ABAE] text-xs font-mono font-bold text-[#76ABAE]">
              SEGMENTATION_FAULT: NULL_POINTER
            </span>
          </div>
        </div>

        <h1 className="text-2xl font-bold tracking-tight mb-2">
          Page Not Found
        </h1>
        <p className="text-sm text-slate-600 dark:text-[#EEEEEE]/70 mb-8 leading-relaxed">
          The memory address or algorithmic path you requested does not exist on this branch. Return to safety or continue solving problems.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/problems"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#76ABAE] hover:bg-[#669699] text-white dark:text-[#222831] font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
          >
            <Terminal className="w-4 h-4" />
            <span>Browse Problems</span>
          </Link>
          <Link
            to="/"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-300 dark:border-[#76ABAE]/30 hover:bg-slate-200/50 dark:hover:bg-[#31363F] font-semibold text-sm flex items-center justify-center gap-2 transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Go to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
