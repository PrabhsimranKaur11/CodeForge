import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function ProtectedRoute({ children }) {
  const { currentUser, authLoading } = useTheme();
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#F0F2F5] dark:bg-[#222831] text-slate-900 dark:text-[#EEEEEE]">
        <div className="relative flex items-center justify-center mb-4">
          <div className="w-14 h-14 rounded-2xl bg-[#76ABAE]/20 border-2 border-[#76ABAE] animate-pulse flex items-center justify-center">
            <span className="text-xl font-black text-[#76ABAE]">&lt;/&gt;</span>
          </div>
        </div>
        <p className="text-sm font-semibold tracking-wide text-slate-500 dark:text-[#EEEEEE]/60">
          Loading CodeForge session…
        </p>
      </div>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return children ? children : <Outlet />;
}
