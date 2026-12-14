import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { authAPI, userAPI } from '../services/api';
import { applyThemeTransition } from '../utils/themeTransition';

const ThemeContext = createContext();

const DEFAULT_SETTINGS = {
  desktopNotifications: true,
  emailNotifications: true,
  sound: true,
  messagePreviews: true,
  mentions: true,
  directMessages: true,
  language: 'English (US)',
  timezone: 'Pacific Time (PT)',
};

export const ThemeProvider = ({ children }) => {
  const readSavedDarkMode = () => {
    try {
      const saved = localStorage.getItem('codeforge_darkMode') ?? localStorage.getItem('syncup_darkMode');
      if (saved === null) return null;
      return saved === 'true' || saved === true || saved === '"true"';
    } catch {
      return null;
    }
  };

  const [darkMode, setDarkMode] = useState(() => {
    const saved = readSavedDarkMode();
    if (saved !== null) return saved;
    // Default to dark mode for CodeForge
    return true;
  });
  const darkModeRef = useRef(darkMode);

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('codeforge_settings') || localStorage.getItem('syncup_settings');
    if (saved) {
      try { return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) }; } catch { return DEFAULT_SETTINGS; }
    }
    return DEFAULT_SETTINGS;
  });

  const [streak, setStreakState] = useState(() => {
    try {
      const s = localStorage.getItem('codeforge_streak');
      return s ? Number(s) : 0;
    } catch {
      return 0;
    }
  });

  const setStreak = (newStreak) => {
    setStreakState(newStreak);
    try {
      localStorage.setItem('codeforge_streak', String(newStreak));
    } catch {}
  };

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const stored = localStorage.getItem('codeforge_user') || localStorage.getItem('codeforge_mock_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [authLoading, setAuthLoading] = useState(false);

  // Sync dark mode class and persist to localStorage
  useEffect(() => {
    darkModeRef.current = darkMode;
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    try {
      localStorage.setItem('codeforge_darkMode', JSON.stringify(darkMode));
      localStorage.setItem('syncup_darkMode', JSON.stringify(darkMode));
    } catch (e) {
      console.warn('Could not persist theme to localStorage', e);
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    const nextDarkMode = !darkModeRef.current;
    darkModeRef.current = nextDarkMode;
    applyThemeTransition(nextDarkMode ? 'dark' : 'light');
    setDarkMode(nextDarkMode);
  };

  const updateSettings = (fields) => {
    setSettings(prev => {
      const updated = { ...prev, ...fields };
      localStorage.setItem('syncup_settings', JSON.stringify(updated));
      return updated;
    });
  };

  // Check auth status on mount
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const userData = await authAPI.getMe();
        if (userData) {
          const userObj = userData.user || userData;
          setCurrentUser(userObj);
          localStorage.setItem('codeforge_user', JSON.stringify(userObj));
          // Sync streak from backend
          if (typeof userObj.streak === 'number') {
            setStreak(userObj.streak);
          }
          return;
        }
      } catch (error) {
        // Backend down or local mode: fallback to persisted user
        const stored = localStorage.getItem('codeforge_user') || localStorage.getItem('codeforge_mock_user');
        if (stored) {
          try {
            const parsed = JSON.parse(stored);
            setCurrentUser(parsed);
            // Fallback: calculate streak from localStorage dates
            if (typeof parsed.streak === 'number') {
              setStreak(parsed.streak);
            }
          } catch {}
        }
      } finally {
        setAuthLoading(false);
      }
    };
    checkAuthStatus();
  }, []);

  const MOCK_USER = {
    _id: 'dev-mock-001',
    fullName: 'Dev User',
    email: 'dev@codeforge.dev',
    avatar: '',
    contestRating: 1684,
    globalRank: '#4,129',
    streak: streak,
    solvedCount: 1,
    badges: [],
    __mock: true,
  };

  const login = async (credentials) => {
    try {
      const data = await authAPI.login(credentials);
      const userObj = data.user || data;
      setCurrentUser(userObj);
      localStorage.setItem('codeforge_user', JSON.stringify(userObj));
      // Sync streak from backend login response
      if (typeof userObj.streak === 'number') {
        setStreak(userObj.streak);
      }
      return userObj;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      const data = await authAPI.register(userData);
      const userObj = data.user || data;
      setCurrentUser(userObj);
      localStorage.setItem('codeforge_user', JSON.stringify(userObj));
      // New user starts at streak 1
      if (typeof userObj.streak === 'number') {
        setStreak(userObj.streak);
      } else {
        setStreak(1);
      }
      return userObj;
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await authAPI.logout();
    } catch (err) {
      console.error(err);
    } finally {
      localStorage.removeItem('codeforge_user');
      localStorage.removeItem('codeforge_mock_user');
      setCurrentUser(null);
    }
  };

  const updateUser = async (id, fields) => {
    try {
      const updatedUser = await userAPI.updateProfile(id, fields);
      const userObj = updatedUser?.user || updatedUser;
      setCurrentUser(userObj);
      localStorage.setItem('codeforge_user', JSON.stringify(userObj));
      return userObj;
    } catch (error) {
      console.warn('Backend profile update failed, applying local fallback:', error);
      const merged = { ...(currentUser || MOCK_USER), ...fields };
      setCurrentUser(merged);
      localStorage.setItem('codeforge_user', JSON.stringify(merged));
      return merged;
    }
  };
  
  const uploadAvatar = async (id, fileOrDataUrl) => {
    try {
      let updatedUser;
      if (typeof fileOrDataUrl === 'string') {
        updatedUser = await userAPI.updateProfile(id, { avatar: fileOrDataUrl });
      } else {
        updatedUser = await userAPI.uploadAvatar(id, fileOrDataUrl);
      }
      const userObj = updatedUser?.user || updatedUser;
      setCurrentUser(userObj);
      localStorage.setItem('codeforge_user', JSON.stringify(userObj));
      return userObj;
    } catch (error) {
      console.warn('Backend avatar upload failed, applying local avatar fallback:', error);
      const merged = {
        ...(currentUser || MOCK_USER),
        avatar: typeof fileOrDataUrl === 'string' ? fileOrDataUrl : (currentUser?.avatar || '')
      };
      setCurrentUser(merged);
      localStorage.setItem('codeforge_user', JSON.stringify(merged));
      return merged;
    }
  };

  return (
    <ThemeContext.Provider value={{
      darkMode, toggleDarkMode,
      settings, updateSettings,
      streak, setStreak,
      currentUser, setCurrentUser, authLoading,
      login, register, logout, updateUser, uploadAvatar
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};

export const useAuth = useTheme;

export default ThemeContext;
