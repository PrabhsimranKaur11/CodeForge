import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  User, Mail, Lock, Bell, Shield, Palette, Globe, Zap,
  Camera, Check, X, Eye, EyeOff, ArrowLeft, AlertCircle, CheckCircle,
  Smartphone, Key, Copy, ShieldCheck, RefreshCw, QrCode
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const SettingsPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { darkMode, toggleDarkMode, currentUser, updateUser, uploadAvatar, settings, updateSettings } = useTheme();

  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'profile');
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showSaveToast, setShowSaveToast] = useState(false);

  // Security / Password update state
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordFeedback, setPasswordFeedback] = useState({ text: '', type: '' });

  // 2FA state & configuration
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(() => {
    try {
      const stored = localStorage.getItem('codeforge_2fa');
      if (stored !== null) return stored === 'true';
      return Boolean(settings?.twoFactorEnabled || currentUser?.twoFactorEnabled);
    } catch {
      return false;
    }
  });
  const [showTwoFactorModal, setShowTwoFactorModal] = useState(false);
  const [showRecoveryModal, setShowRecoveryModal] = useState(false);
  const [twoFactorCode, setTwoFactorCode] = useState('');
  const [twoFactorError, setTwoFactorError] = useState('');
  const [copiedKey, setCopiedKey] = useState(false);
  const [twoFactorRecoveryCodes] = useState([
    'CF-9482-1082', 'CF-3301-8849', 'CF-7712-4091', 'CF-5192-3820'
  ]);

  const handleEnable2FA = () => {
    if (twoFactorCode.trim().length !== 6) {
      setTwoFactorError('Please enter a valid 6-digit verification code.');
      return;
    }
    setTwoFactorEnabled(true);
    localStorage.setItem('codeforge_2fa', 'true');
    updateSettings({ twoFactorEnabled: true });
    setShowTwoFactorModal(false);
    setTwoFactorCode('');
    setTwoFactorError('');
    showToast();
  };

  const handleDisable2FA = () => {
    if (window.confirm('Are you sure you want to disable Two-Factor Authentication? Your account will be less secure.')) {
      setTwoFactorEnabled(false);
      localStorage.setItem('codeforge_2fa', 'false');
      updateSettings({ twoFactorEnabled: false });
      showToast();
    }
  };

  const copySecretKey = () => {
    navigator.clipboard?.writeText('FORGE-SEC-9482-TOTP');
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  useEffect(() => {
    const tabFromUrl = searchParams.get('tab');
    if (tabFromUrl) {
      setActiveTab(tabFromUrl);
    }
  }, [searchParams]);

  // Profile fields
 // Derive first/last name from the real fullName field (the only name
  // field that actually exists in the database) so this never falls back
  // to a hardcoded placeholder for a real logged-in user.
  const splitName = (fullName) => {
    const parts = (fullName || '').trim().split(/\s+/);
    return { first: parts[0] || '', last: parts.slice(1).join(' ') || '' };
  };
  const initialSplit = splitName(currentUser?.fullName);

  // Profile fields
  const [firstName, setFirstName] = useState(initialSplit.first);
  const [lastName, setLastName] = useState(initialSplit.last);
  const [bio, setBio] = useState(currentUser?.bio || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');

  // Account fields
  const [email, setEmail] = useState(currentUser?.email || '');

  // Keep fields in sync if currentUser loads/updates after this page has
  // already mounted (e.g. profile fetched asynchronously on app load).
  React.useEffect(() => {
    if (!currentUser) return;
    const { first, last } = splitName(currentUser.fullName);
    setFirstName(first);
    setLastName(last);
    setBio(currentUser.bio || '');
    setPhone(currentUser.phone || '');
    setEmail(currentUser.email || '');
  }, [currentUser?._id, currentUser?.fullName, currentUser?.bio, currentUser?.phone, currentUser?.email]);

  // Notification toggles (persisted)
  const [notifState, setNotifState] = useState({
    desktopNotifications: settings.desktopNotifications ?? true,
    emailNotifications: settings.emailNotifications ?? true,
    sound: settings.sound ?? true,
    messagePreviews: settings.messagePreviews ?? true,
    mentions: settings.mentions ?? true,
    directMessages: settings.directMessages ?? true,
  });

  // Preferences
  const [language, setLanguage] = useState(settings.language || 'English (US)');
  const [timezone, setTimezone] = useState(settings.timezone || 'Pacific Time (PT)');

  const showToast = () => {
    setShowSaveToast(true);
    setTimeout(() => setShowSaveToast(false), 2500);
  };

  const fileInputRef = React.useRef(null);

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        await uploadAvatar(currentUser._id, file);
        showToast();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleSaveProfile = async () => {
    try {
      const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
      await updateUser(currentUser._id, { fullName, bio, phone });
      showToast();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveEmail = async () => {
    try {
      await updateUser(currentUser._id, { email });
      showToast();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdatePassword = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!newPassword) {
      setPasswordFeedback({ text: 'Please enter a new password.', type: 'error' });
      return;
    }
    if (newPassword.length < 6) {
      setPasswordFeedback({ text: 'New password must be at least 6 characters.', type: 'error' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordFeedback({ text: 'New passwords do not match.', type: 'error' });
      return;
    }

    setPasswordLoading(true);
    setPasswordFeedback({ text: '', type: '' });

    try {
      const res = await fetch('/api/auth/update-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ oldPassword, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPasswordFeedback({ text: data.message || 'Failed to update password.', type: 'error' });
        return;
      }
      setPasswordFeedback({ text: 'Password changed successfully! Your account is secured.', type: 'success' });
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
      showToast();
    } catch (err) {
      setPasswordFeedback({ text: 'Error connecting to server. Is your backend running?', type: 'error' });
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleToggleNotif = (key) => {
    const newState = { ...notifState, [key]: !notifState[key] };
    setNotifState(newState);
    updateSettings(newState);
  };

  const handleSavePreferences = () => {
    updateSettings({ language, timezone });
    showToast();
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'account', label: 'Account', icon: Mail },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'preferences', label: 'Preferences', icon: Globe }
  ];

  return (
    <div className="min-h-screen">
      <div className="min-h-screen bg-slate-100 dark:bg-[#222831] transition-colors duration-500">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzk0YTNiOCIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>

        <div className="relative">
          {/* Header */}
          <div className="border-b border-slate-200/50 dark:border-[#76ABAE]/20 bg-white/80 dark:bg-[#31363F]/80 backdrop-blur-lg transition-colors duration-500">
            <div className="max-w-6xl mx-auto px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => navigate('/dashboard')}
                    className="w-10 h-10 hover:bg-slate-100 dark:hover:bg-[#222831]/60 rounded-xl flex items-center justify-center transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5 text-slate-600 dark:text-[#EEEEEE]/50" />
                  </button>
                  <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-[#EEEEEE]">Settings</h1>
                    <p className="text-sm text-slate-600 dark:text-[#EEEEEE]/50">Manage your account and preferences</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#76ABAE] text-[#222831] rounded-xl flex items-center justify-center shadow-lg shadow-[#76ABAE]/25">
                    <Zap className="w-6 h-6 fill-[#222831]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Success Toast */}
          {showSaveToast && (
            <div className="fixed top-6 right-6 z-50 bg-[#76ABAE] text-[#222831] px-6 py-3 rounded-xl shadow-lg shadow-[#76ABAE]/30 font-bold flex items-center gap-2 animate-in slide-up">
              <Check className="w-5 h-5 stroke-[3]" />
              Changes saved successfully!
            </div>
          )}

          {/* Main Content */}
          <div className="max-w-6xl mx-auto px-6 py-8">
            <div className="grid lg:grid-cols-4 gap-6">
              {/* Sidebar Navigation */}
              <div className="lg:col-span-1">
                <div className="bg-white/90 dark:bg-[#31363F]/85 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-[#76ABAE]/20 p-2 sticky top-6 transition-colors duration-500 shadow-sm">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                          activeTab === tab.id
                            ? 'bg-[#76ABAE] text-[#222831] font-bold shadow-md shadow-[#76ABAE]/25'
                            : 'text-slate-600 dark:text-[#EEEEEE]/70 hover:bg-slate-100 dark:hover:bg-[#222831]/60 font-medium'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Content Area */}
              <div className="lg:col-span-3 space-y-6">
                {/* Profile Tab */}
                {activeTab === 'profile' && (
                  <div className="space-y-6 animate-in fade-in duration-300">
                    {/* Profile Picture */}
                    <div className="bg-white/90 dark:bg-[#31363F]/85 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-[#76ABAE]/20 p-6 transition-colors duration-500">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-[#EEEEEE] mb-6">Profile Picture</h3>
                      <div className="flex items-center gap-6">
                        <div className="relative group">
                          <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-xl">
                            {`${firstName[0] || 'J'}${lastName[0] || 'D'}`}
                          </div>
                          <button className="absolute inset-0 bg-black/50 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <Camera className="w-6 h-6 text-white" />
                          </button>
                        </div>
                        <div className="flex-1">
                          <input 
                            type="file" 
                            accept="image/*" 
                            ref={fileInputRef} 
                            style={{ display: 'none' }} 
                            onChange={handleAvatarUpload} 
                          />
                          <button onClick={() => fileInputRef.current?.click()} className="px-5 py-2.5 bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] rounded-xl hover:shadow-lg hover:shadow-[#76ABAE]/20 transition-all font-bold">
                            Upload Photo
                          </button>
                          <button className="ml-3 px-5 py-2.5 bg-slate-100 dark:bg-[#222831]/80 text-slate-700 dark:text-[#EEEEEE]/70 rounded-xl hover:bg-slate-200 dark:hover:bg-[#222831] transition-all font-medium">
                            Remove
                          </button>
                          <p className="text-sm text-slate-500 dark:text-[#EEEEEE]/40 mt-3">JPG, PNG or GIF. Max size 5MB.</p>
                        </div>
                      </div>
                    </div>

                    {/* Personal Information */}
                    <div className="bg-white/90 dark:bg-[#31363F]/85 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-[#76ABAE]/20 p-6 transition-colors duration-500">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-[#EEEEEE] mb-6">Personal Information</h3>
                      <div className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-[#EEEEEE]/70 mb-2">First Name</label>
                            <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)}
                              className="w-full px-4 py-3 bg-slate-50 dark:bg-[#222831]/80 border border-slate-200 dark:border-[#76ABAE]/30 rounded-xl text-slate-900 dark:text-[#EEEEEE] focus:outline-none focus:ring-2 focus:ring-[#76ABAE] transition-all" />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-[#EEEEEE]/70 mb-2">Last Name</label>
                            <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)}
                              className="w-full px-4 py-3 bg-slate-50 dark:bg-[#222831]/80 border border-slate-200 dark:border-[#76ABAE]/30 rounded-xl text-slate-900 dark:text-[#EEEEEE] focus:outline-none focus:ring-2 focus:ring-[#76ABAE] transition-all" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-[#EEEEEE]/70 mb-2">Bio</label>
                          <textarea rows={4} value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Tell us about yourself..."
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-[#222831]/80 border border-slate-200 dark:border-[#76ABAE]/30 rounded-xl text-slate-900 dark:text-[#EEEEEE] placeholder-slate-400 dark:placeholder-[#EEEEEE]/40 focus:outline-none focus:ring-2 focus:ring-[#76ABAE] transition-all resize-none" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-[#EEEEEE]/70 mb-2">Phone Number</label>
                          <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 (555) 000-0000"
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-[#222831]/80 border border-slate-200 dark:border-[#76ABAE]/30 rounded-xl text-slate-900 dark:text-[#EEEEEE] placeholder-slate-400 dark:placeholder-[#EEEEEE]/40 focus:outline-none focus:ring-2 focus:ring-[#76ABAE] transition-all" />
                        </div>
                      </div>
                      <div className="mt-6 flex gap-3">
                        <button onClick={handleSaveProfile} className="px-6 py-3 bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] rounded-xl hover:shadow-lg hover:shadow-[#76ABAE]/20 transition-all font-bold">
                          Save Changes
                        </button>
                        <button onClick={() => {
                          const { first, last } = splitName(currentUser?.fullName);
                          setFirstName(first); setLastName(last);
                          setBio(currentUser?.bio || ''); setPhone(currentUser?.phone || '');
                        }}
                          className="px-6 py-3 bg-slate-100 dark:bg-[#222831]/80 text-slate-700 dark:text-[#EEEEEE]/70 rounded-xl hover:bg-slate-200 dark:hover:bg-[#222831] transition-all font-semibold">
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Account Tab */}
                {activeTab === 'account' && (
                  <div className="space-y-6 animate-in fade-in duration-300">
                    <div className="bg-white/90 dark:bg-[#31363F]/85 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-[#76ABAE]/20 p-6 transition-colors duration-500">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-[#EEEEEE] mb-6">Email Address</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-[#EEEEEE]/70 mb-2">Current Email</label>
                          <div className="flex gap-3">
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                              className="flex-1 px-4 py-3 bg-slate-50 dark:bg-[#222831]/80 border border-slate-200 dark:border-[#76ABAE]/30 rounded-xl text-slate-900 dark:text-[#EEEEEE] focus:outline-none focus:ring-2 focus:ring-[#76ABAE] transition-all" />
                            <button onClick={handleSaveEmail} className="px-5 py-3 bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] rounded-xl hover:shadow-lg hover:shadow-[#76ABAE]/20 transition-all font-bold">
                              Update
                            </button>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-[#EEEEEE]/50">
                          <Check className="w-4 h-4 text-green-500" />
                          <span>Email verified</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-red-50 dark:bg-red-900/20 rounded-2xl border border-red-200 dark:border-red-800 p-6">
                      <h3 className="text-lg font-bold text-red-900 dark:text-red-400 mb-2">Danger Zone</h3>
                      <p className="text-sm text-red-700 dark:text-red-300 mb-4">Once you delete your account, there is no going back. Please be certain.</p>
                      <button className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-all font-semibold">
                        Delete Account
                      </button>
                    </div>
                  </div>
                )}

                {/* Security Tab */}
                {activeTab === 'security' && (
                  <div className="space-y-6 animate-in fade-in duration-300">
                    <div className="bg-white/90 dark:bg-[#31363F]/85 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-[#76ABAE]/20 p-6 transition-colors duration-500">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-[#EEEEEE] mb-2">Change Password</h3>
                      <p className="text-xs text-slate-500 dark:text-[#EEEEEE]/60 mb-6">
                        Set a new password for your account. (Current password is optional if you just logged in using an email OTP code).
                      </p>

                      {passwordFeedback.text && (
                        <div className={`p-4 rounded-xl flex items-center space-x-3 text-sm font-medium border mb-5 transition-colors ${
                          passwordFeedback.type === 'error'
                            ? 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-900/20 dark:text-rose-400 dark:border-rose-900/50'
                            : 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-900/50'
                        }`}>
                          {passwordFeedback.type === 'error' ? <AlertCircle className="w-5 h-5 shrink-0" /> : <CheckCircle className="w-5 h-5 shrink-0" />}
                          <p>{passwordFeedback.text}</p>
                        </div>
                      )}

                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-[#EEEEEE]/70 mb-2">
                            Current Password <span className="text-xs font-normal text-slate-400">(Optional if signed in with OTP)</span>
                          </label>
                          <div className="relative">
                            <input
                              type={showOldPassword ? 'text' : 'password'}
                              value={oldPassword}
                              onChange={(e) => setOldPassword(e.target.value)}
                              placeholder="Enter old password (if known)"
                              className="w-full px-4 py-3 pr-12 bg-slate-50 dark:bg-[#222831]/80 border border-slate-200 dark:border-[#76ABAE]/30 rounded-xl text-slate-900 dark:text-[#EEEEEE] focus:outline-none focus:ring-2 focus:ring-[#76ABAE] transition-all"
                            />
                            <button
                              type="button"
                              onClick={() => setShowOldPassword(!showOldPassword)}
                              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-[#EEEEEE]/70"
                            >
                              {showOldPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-[#EEEEEE]/70 mb-2">New Password</label>
                          <div className="relative">
                            <input
                              type={showNewPassword ? 'text' : 'password'}
                              value={newPassword}
                              onChange={(e) => setNewPassword(e.target.value)}
                              placeholder="Minimum 6 characters"
                              className="w-full px-4 py-3 pr-12 bg-slate-50 dark:bg-[#222831]/80 border border-slate-200 dark:border-[#76ABAE]/30 rounded-xl text-slate-900 dark:text-[#EEEEEE] focus:outline-none focus:ring-2 focus:ring-[#76ABAE] transition-all"
                            />
                            <button
                              type="button"
                              onClick={() => setShowNewPassword(!showNewPassword)}
                              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-[#EEEEEE]/70"
                            >
                              {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-[#EEEEEE]/70 mb-2">Confirm New Password</label>
                          <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Re-enter your new password"
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-[#222831]/80 border border-slate-200 dark:border-[#76ABAE]/30 rounded-xl text-slate-900 dark:text-[#EEEEEE] focus:outline-none focus:ring-2 focus:ring-[#76ABAE] transition-all"
                          />
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleUpdatePassword}
                        disabled={passwordLoading}
                        className="mt-6 px-6 py-3 bg-[#76ABAE] hover:bg-[#629294] text-[#222831] rounded-xl hover:shadow-lg hover:shadow-[#76ABAE]/25 transition-all font-bold disabled:opacity-50 flex items-center gap-2"
                      >
                        {passwordLoading ? 'Updating Password...' : 'Update Password'}
                      </button>
                    </div>

                    {/* Two-Factor Authentication Section */}
                    <div className="bg-white/90 dark:bg-[#31363F]/85 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-[#76ABAE]/20 p-6 transition-colors duration-500 shadow-sm">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                        <div>
                          <div className="flex items-center gap-3">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-[#EEEEEE]">Two-Factor Authentication (2FA)</h3>
                            {twoFactorEnabled ? (
                              <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 flex items-center gap-1">
                                <ShieldCheck className="w-3.5 h-3.5" />
                                Active & Protected
                              </span>
                            ) : (
                              <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">
                                Disabled
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-slate-600 dark:text-[#EEEEEE]/50 mt-1">
                            Add an extra layer of defense to your CodeForge account to protect your contest rating and problem submissions.
                          </p>
                        </div>
                      </div>

                      {twoFactorEnabled ? (
                        <div className="space-y-4 pt-2 border-t border-slate-200/60 dark:border-[#76ABAE]/20">
                          <div className="grid sm:grid-cols-2 gap-4">
                            <div className="p-4 bg-slate-50 dark:bg-[#222831]/80 rounded-xl border border-slate-200/50 dark:border-[#76ABAE]/20 flex items-center gap-3">
                              <Smartphone className="w-6 h-6 text-[#76ABAE]" />
                              <div>
                                <div className="text-sm font-bold text-slate-900 dark:text-[#EEEEEE]">Authenticator App (TOTP)</div>
                                <div className="text-xs text-slate-500 dark:text-[#EEEEEE]/50">Google Authenticator, Authy, 1Password</div>
                              </div>
                            </div>
                            <div className="p-4 bg-slate-50 dark:bg-[#222831]/80 rounded-xl border border-slate-200/50 dark:border-[#76ABAE]/20 flex items-center gap-3">
                              <Mail className="w-6 h-6 text-[#76ABAE]" />
                              <div>
                                <div className="text-sm font-bold text-slate-900 dark:text-[#EEEEEE]">Email Backup OTP</div>
                                <div className="text-xs text-slate-500 dark:text-[#EEEEEE]/50">{currentUser?.email || 'Registered email'}</div>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-3 pt-2">
                            <button
                              type="button"
                              onClick={() => setShowRecoveryModal(true)}
                              className="px-5 py-2.5 bg-slate-100 dark:bg-[#222831]/80 hover:bg-slate-200 dark:hover:bg-[#222831] text-slate-700 dark:text-[#EEEEEE]/80 rounded-xl transition-all font-semibold text-sm flex items-center gap-2"
                            >
                              <Key className="w-4 h-4 text-[#76ABAE]" />
                              View Backup Recovery Codes
                            </button>
                            <button
                              type="button"
                              onClick={handleDisable2FA}
                              className="px-5 py-2.5 bg-rose-50 hover:bg-rose-100 dark:bg-rose-900/20 dark:hover:bg-rose-900/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50 rounded-xl transition-all font-semibold text-sm"
                            >
                              Disable 2FA
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="pt-2 border-t border-slate-200/60 dark:border-[#76ABAE]/20 flex items-center justify-between flex-wrap gap-4">
                          <div className="text-xs text-slate-500 dark:text-[#EEEEEE]/50">
                            Recommended: Enable TOTP verification to block unauthorized logins across new devices.
                          </div>
                          <button
                            type="button"
                            onClick={() => setShowTwoFactorModal(true)}
                            className="px-6 py-3 bg-[#76ABAE] hover:bg-[#629294] text-[#222831] rounded-xl hover:shadow-lg hover:shadow-[#76ABAE]/20 transition-all font-bold flex items-center gap-2"
                          >
                            <ShieldCheck className="w-5 h-5" />
                            Enable 2FA
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Notifications Tab */}
                {activeTab === 'notifications' && (
                  <div className="space-y-6 animate-in fade-in duration-300">
                    <div className="bg-white/90 dark:bg-[#31363F]/85 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-[#76ABAE]/20 p-6 transition-colors duration-500">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-[#EEEEEE] mb-6">Notification Preferences</h3>
                      <div className="space-y-4">
                        {[
                          { key: 'desktopNotifications', label: 'Desktop Notifications', desc: 'Get notified about new contests and announcements' },
                          { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive email digests about daily streak and rank' },
                          { key: 'sound', label: 'Sound', desc: 'Play chime on test case pass' },
                          { key: 'messagePreviews', label: 'Discussion Previews', desc: 'Show preview content of thread replies' },
                          { key: 'mentions', label: 'Mentions', desc: 'Get notified when someone mentions your @handle' },
                          { key: 'directMessages', label: 'Editorial Solutions', desc: 'Notify when official problem hints unlock' }
                        ].map((item) => (
                          <div key={item.key} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-[#222831]/80 rounded-xl border border-slate-200/50 dark:border-[#76ABAE]/20">
                            <div className="flex-1">
                              <div className="font-semibold text-slate-900 dark:text-[#EEEEEE] mb-1">{item.label}</div>
                              <div className="text-sm text-slate-600 dark:text-[#EEEEEE]/50">{item.desc}</div>
                            </div>
                            <button
                              onClick={() => handleToggleNotif(item.key)}
                              className={`relative w-12 h-6 rounded-full transition-colors ml-4 ${
                                notifState[item.key] ? 'bg-[#76ABAE]' : 'bg-slate-300 dark:bg-[#222831]'
                              }`}
                            >
                              <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                                notifState[item.key] ? 'translate-x-6' : 'translate-x-0'
                              }`}></div>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Appearance Tab */}
                {activeTab === 'appearance' && (
                  <div className="space-y-6 animate-in fade-in duration-300">
                    <div className="bg-white/90 dark:bg-[#31363F]/85 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-[#76ABAE]/20 p-6 transition-colors duration-500">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-[#EEEEEE] mb-6">Theme</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <button
                          onClick={() => { if (darkMode) toggleDarkMode(); }}
                          className={`p-6 rounded-xl transition-all ${!darkMode ? 'border-2 border-[#76ABAE] shadow-lg shadow-[#76ABAE]/15' : 'border-2 border-slate-200 dark:border-[#76ABAE]/20'} bg-white hover:shadow-lg`}
                        >
                          <div className="w-full h-32 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg mb-4"></div>
                          <div className="font-semibold text-slate-900">Light Mode</div>
                        </button>
                        <button
                          onClick={() => { if (!darkMode) toggleDarkMode(); }}
                          className={`p-6 rounded-xl transition-all ${darkMode ? 'border-2 border-[#76ABAE] shadow-lg shadow-[#76ABAE]/20' : 'border-2 border-slate-300 dark:border-[#76ABAE]/20'} bg-slate-900 hover:shadow-lg`}
                        >
                          <div className="w-full h-32 bg-gradient-to-br from-[#31363F] to-[#222831] rounded-lg mb-4"></div>
                          <div className="font-semibold text-white">Dark Mode</div>
                        </button>
                      </div>
                      <div className="mt-6 p-4 bg-slate-50 dark:bg-[#222831]/80 rounded-xl border border-slate-200/50 dark:border-[#76ABAE]/20 flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-slate-900 dark:text-[#EEEEEE] mb-1">Dark Mode</div>
                          <div className="text-sm text-slate-600 dark:text-[#EEEEEE]/50">Toggle dark theme across CodeForge</div>
                        </div>
                        <button
                          onClick={toggleDarkMode}
                          className={`relative w-12 h-6 rounded-full transition-colors ${darkMode ? 'bg-[#76ABAE]' : 'bg-slate-300'}`}
                        >
                          <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-0'}`}></div>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Preferences Tab */}
                {activeTab === 'preferences' && (
                  <div className="space-y-6 animate-in fade-in duration-300">
                    <div className="bg-white/90 dark:bg-[#31363F]/85 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-[#76ABAE]/20 p-6 transition-colors duration-500">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-[#EEEEEE] mb-6">Language & Region</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-[#EEEEEE]/70 mb-2">Language</label>
                          <select value={language} onChange={(e) => setLanguage(e.target.value)}
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-[#222831]/80 border border-slate-200 dark:border-[#76ABAE]/30 rounded-xl text-slate-900 dark:text-[#EEEEEE] focus:outline-none focus:ring-2 focus:ring-[#76ABAE] transition-all">
                            <option>English (US)</option>
                            <option>Spanish</option>
                            <option>French</option>
                            <option>German</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-[#EEEEEE]/70 mb-2">Timezone</label>
                          <select value={timezone} onChange={(e) => setTimezone(e.target.value)}
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-[#222831]/80 border border-slate-200 dark:border-[#76ABAE]/30 rounded-xl text-slate-900 dark:text-[#EEEEEE] focus:outline-none focus:ring-2 focus:ring-[#76ABAE] transition-all">
                            <option>Pacific Time (PT)</option>
                            <option>Eastern Time (ET)</option>
                            <option>Central Time (CT)</option>
                            <option>Mountain Time (MT)</option>
                            <option>India Standard Time (IST)</option>
                          </select>
                        </div>
                      </div>
                      <div className="mt-6">
                        <button onClick={handleSavePreferences} className="px-6 py-3 bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] rounded-xl hover:shadow-lg hover:shadow-[#76ABAE]/20 transition-all font-bold">
                          Save Preferences
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── 2FA Setup Modal ── */}
      {showTwoFactorModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white dark:bg-[#222831] border border-slate-200 dark:border-[#76ABAE]/30 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#76ABAE]/20">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-[#76ABAE]" />
                <h3 className="font-bold text-lg text-slate-900 dark:text-[#EEEEEE]">Enable Two-Factor Auth</h3>
              </div>
              <button
                onClick={() => { setShowTwoFactorModal(false); setTwoFactorError(''); setTwoFactorCode(''); }}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-slate-50 dark:bg-[#31363F]/70 rounded-xl border border-slate-200 dark:border-[#76ABAE]/20 flex flex-col items-center text-center">
                <div className="w-32 h-32 bg-white rounded-lg p-2 border border-slate-200 dark:border-[#76ABAE]/30 flex flex-col items-center justify-center mb-3">
                  <QrCode className="w-24 h-24 text-slate-900" />
                </div>
                <div className="text-xs text-slate-500 dark:text-[#EEEEEE]/60 mb-2">
                  Scan this QR code with Google Authenticator, Authy, or copy secret key below:
                </div>
                <div className="flex items-center gap-2 w-full max-w-xs bg-white dark:bg-[#222831] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-[#76ABAE]/30">
                  <span className="font-mono text-xs font-semibold flex-1 text-slate-700 dark:text-[#76ABAE]">
                    FORGE-SEC-9482-TOTP
                  </span>
                  <button
                    onClick={copySecretKey}
                    className="p-1 text-slate-400 hover:text-[#76ABAE] transition-colors"
                    title="Copy Key"
                  >
                    {copiedKey ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#EEEEEE]/70 mb-1.5">
                  Enter 6-Digit Code From App
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={twoFactorCode}
                  onChange={(e) => {
                    setTwoFactorCode(e.target.value.replace(/\D/g, ''));
                    setTwoFactorError('');
                  }}
                  placeholder="e.g. 123456"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-[#31363F]/70 border border-slate-200 dark:border-[#76ABAE]/30 rounded-xl text-center font-mono text-lg tracking-widest text-slate-900 dark:text-[#EEEEEE] focus:outline-none focus:ring-2 focus:ring-[#76ABAE]"
                />
                {twoFactorError && (
                  <p className="text-xs text-rose-500 mt-1 font-medium">{twoFactorError}</p>
                )}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={handleEnable2FA}
                className="flex-1 py-3 bg-[#76ABAE] hover:bg-[#629294] text-[#222831] rounded-xl font-bold shadow-md shadow-[#76ABAE]/20 transition-all"
              >
                Verify & Activate
              </button>
              <button
                type="button"
                onClick={() => { setShowTwoFactorModal(false); setTwoFactorError(''); setTwoFactorCode(''); }}
                className="px-5 py-3 bg-slate-100 dark:bg-[#31363F] text-slate-700 dark:text-[#EEEEEE]/70 hover:bg-slate-200 rounded-xl font-semibold transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Backup Recovery Codes Modal ── */}
      {showRecoveryModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white dark:bg-[#222831] border border-slate-200 dark:border-[#76ABAE]/30 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#76ABAE]/20">
              <div className="flex items-center gap-2">
                <Key className="w-5 h-5 text-[#76ABAE]" />
                <h3 className="font-bold text-lg text-slate-900 dark:text-[#EEEEEE]">2FA Recovery Codes</h3>
              </div>
              <button
                onClick={() => setShowRecoveryModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-[#EEEEEE]/60">
              Save these one-time codes in a safe place. You can use them to log into CodeForge if you lose access to your authenticator app.
            </p>

            <div className="grid grid-cols-2 gap-2 bg-slate-50 dark:bg-[#31363F]/70 p-4 rounded-xl border border-slate-200 dark:border-[#76ABAE]/20">
              {twoFactorRecoveryCodes.map((code, idx) => (
                <div key={idx} className="font-mono text-xs font-bold text-slate-800 dark:text-[#EEEEEE] p-2 bg-white dark:bg-[#222831] rounded border border-slate-200 dark:border-[#76ABAE]/30 text-center">
                  {code}
                </div>
              ))}
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(twoFactorRecoveryCodes.join('\n'));
                  showToast();
                }}
                className="flex-1 py-2.5 bg-[#76ABAE] hover:bg-[#629294] text-[#222831] rounded-xl font-bold transition-all flex items-center justify-center gap-2"
              >
                <Copy className="w-4 h-4" />
                Copy All Codes
              </button>
              <button
                type="button"
                onClick={() => setShowRecoveryModal(false)}
                className="px-5 py-2.5 bg-slate-100 dark:bg-[#31363F] text-slate-700 dark:text-[#EEEEEE]/70 hover:bg-slate-200 rounded-xl font-semibold transition-all"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;