import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useWorkspace } from '../context/WorkspaceContext';
import { AlertCircle } from 'lucide-react';

const JoinWorkspacePage = () => {
  const { code } = useParams();
  const navigate = useNavigate();
  const { currentUser, authLoading } = useTheme();
  const { joinWorkspace } = useWorkspace();
  const [error, setError] = useState(null);
  const [status, setStatus] = useState('Checking invite code...');

  useEffect(() => {
    if (authLoading) return;

    const processJoin = async () => {
      const inviteCode = code ? code.trim().toUpperCase() : '';
      if (!inviteCode) {
        setError('No invite code provided.');
        return;
      }

      if (!currentUser) {
        // Not logged in: store the code and redirect to login
        localStorage.setItem('syncup_join_code', inviteCode);
        setStatus('You need to log in to join. Redirecting to login...');
        setTimeout(() => {
          navigate('/login');
        }, 1200);
        return;
      }

      // Logged in: join the workspace
      try {
        setStatus('Joining workspace...');
        const joined = await joinWorkspace(inviteCode);
        localStorage.removeItem('syncup_join_code');
        setStatus('Successfully joined! Opening workspace...');
        setTimeout(() => {
          navigate(`/dashboard/${joined._id}`);
        }, 1000);
      } catch (err) {
        console.error('Failed to join workspace:', err);
        setError(err.message || 'Failed to join the workspace. The code may be invalid or expired.');
      }
    };

    processJoin();
  }, [code, currentUser, authLoading, joinWorkspace, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-[#222831] dark:to-[#31363F] flex items-center justify-center p-6 font-sans">
      <div className="bg-white/80 dark:bg-[#31363F]/80 backdrop-blur-xl rounded-[2rem] shadow-2xl w-full max-w-md border border-slate-200/50 dark:border-[#76ABAE]/20 p-8 space-y-6 text-center">
        
        {/* Animated Accent Ring */}
        <div className="relative mx-auto w-20 h-20 flex items-center justify-center">
          {error ? (
            <div className="w-16 h-16 bg-rose-500/10 dark:bg-rose-500/20 text-rose-500 rounded-2xl flex items-center justify-center shadow-lg">
              <AlertCircle className="w-8 h-8" />
            </div>
          ) : (
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 border-4 border-blue-500/20 dark:border-[#76ABAE]/20 rounded-full w-16 h-16"></div>
              <div className="absolute inset-0 border-4 border-t-blue-600 dark:border-t-[#76ABAE] border-r-transparent border-b-transparent border-l-transparent rounded-full w-16 h-16 animate-spin"></div>
            </div>
          )}
        </div>

        {/* Text Area */}
        <div className="space-y-3">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-[#EEEEEE]">
            {error ? 'Unable to Join' : 'Joining Workspace'}
          </h2>
          
          <p className="text-sm font-medium text-slate-500 dark:text-[#EEEEEE]/70">
            {error ? error : status}
          </p>
        </div>

        {error && (
          <div className="pt-4 space-y-3">
            <button
              onClick={() => navigate('/workspaces')}
              className="w-full py-3 px-4 bg-blue-600 dark:bg-[#76ABAE] hover:bg-blue-700 dark:hover:bg-[#76ABAE]/80 text-white dark:text-[#222831] rounded-xl font-bold tracking-wide shadow-lg transition-all duration-150"
            >
              Go to Workspaces
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default JoinWorkspacePage;
