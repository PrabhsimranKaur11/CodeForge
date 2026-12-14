import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';

// Core shell layout & auth guards
import AppLayout from './components/AppLayout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import NotFoundPage from './pages/NotFoundPage';

import DashboardPage from './pages/DashboardPage';
import ProblemListPage from './pages/ProblemListPage';
import ProblemDetailPage from './pages/ProblemDetailPage';
import VisualizerHubPage from './pages/VisualizerHubPage';
import VisualizerPlayerPage from './pages/VisualizerPlayerPage';
import ExplorePage from './pages/ExplorePage';
import StudyPlanDetailPage from './pages/StudyPlanDetailPage';
import ContestsPage from './pages/ContestsPage';
import ContestDetailPage from './pages/ContestDetailPage';
import ContestLeaderboardPage from './pages/ContestLeaderboardPage';
import DiscussPage from './pages/DiscussPage';
import DiscussDetailPage from './pages/DiscussDetailPage';
import CreateDiscussionPage from './pages/CreateDiscussionPage';
import InterviewPage from './pages/InterviewPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import PaymentPage from './pages/PaymentPage';
import TransactionsPage from './pages/TransactionsPage';
import ThemeDemo from './components/ui/demo';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
            {/* Public Marketing & Auth Pages */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<RegisterPage />} />
            <Route path="/register" element={<Navigate to="/signup" replace />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path="/checkout" element={<Navigate to="/payment" replace />} />

            {/* Legacy redirect */}
            <Route path="/workspaces" element={<Navigate to="/dashboard" replace />} />

            {/* Platform Application Routes — protected behind auth, wrapped with CodeForge AppLayout */}
            <Route element={<ProtectedRoute />}>
              <Route element={<AppLayout />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/problems" element={<ProblemListPage />} />
                <Route path="/problems/:slug" element={<ProblemDetailPage />} />
                <Route path="/visualizer" element={<VisualizerHubPage />} />
                <Route path="/visualizer/:topic" element={<VisualizerPlayerPage />} />
                <Route path="/explore" element={<ExplorePage />} />
                <Route path="/study-plan" element={<Navigate to="/explore" replace />} />
                <Route path="/study-plan/:id" element={<StudyPlanDetailPage />} />
                <Route path="/contests" element={<ContestsPage />} />
                <Route path="/contests/:id" element={<ContestDetailPage />} />
                <Route path="/contests/:id/leaderboard" element={<ContestLeaderboardPage />} />
                <Route path="/discuss" element={<DiscussPage />} />
                <Route path="/discuss/new" element={<CreateDiscussionPage />} />
                <Route path="/discuss/:id" element={<DiscussDetailPage />} />
                <Route path="/interview" element={<InterviewPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/profile/:username" element={<ProfilePage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/transactions" element={<TransactionsPage />} />
              </Route>
            </Route>

            {/* Theme Toggle Showcase Demo */}
            <Route path="/theme-demo" element={<ThemeDemo />} />

            {/* 404 Route */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Router>
    </ThemeProvider>
  );
}

export default App;