import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import { User, Problem, ThemeMode } from '../types';
import { authService } from '../services/authService';
import {
  apiFetch,
  getToken,
  onUnauthorized,
} from '../services/api';
import { storageService } from '../services/storageService';
import { mockProblems } from '../data/mockData';

/*
 * These optional fields are used by the new Navbar and Sidebar.
 * Keeping them here means types.ts does not need to be changed yet.
 */
type AppUser = User & {
  avatarUrl?: string;
  targetRole?: string;
};

interface AppContextType {
  user: AppUser | null;
  isAuthenticated: boolean;
  theme: ThemeMode;
  activeTab: string;
  currentProblem: Problem | null;
  activeCompanyId: string | null;
  activeSubjectId: string | null;
  searchQuery: string;
  notifications: string[];
  solvedCount: number;
  prepVerseScore: number;

  // User and theme actions
  setUser: (user: AppUser | null) => void;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;

  // Navigation actions
  navigate: (tab: string, extraId?: string) => void;
  openProblemInArena: (problem: Problem) => void;
  openCompanyDetail: (companyId: string) => void;
  openSubjectDetail: (subjectId: string) => void;

  // Search and problem actions
  setSearchQuery: (query: string) => void;
  markProblemSolved: (
    problemId: string,
    code: string,
    language: string
  ) => void;

  // Authentication actions
  loginDemoUser: () => Promise<void>;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

/*
 * Saved user preference is preserved.
 * New users with no saved preference start in dark mode.
 */
function initialTheme(): ThemeMode {
  const serverTheme = authService.getCurrentUser()?.theme;

  if (serverTheme === 'light' || serverTheme === 'dark') {
    return serverTheme;
  }

  const savedTheme = localStorage.getItem('prepverse_theme');

  return savedTheme === 'light' ? 'light' : 'dark';
}

export const AppProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [user, setUser] = useState<AppUser | null>(() =>
    authService.getCurrentUser()
  );

  const [theme, setThemeState] = useState<ThemeMode>(initialTheme);

  const [activeTab, setActiveTab] = useState<string>('dashboard');

  const [currentProblem, setCurrentProblem] =
    useState<Problem | null>(mockProblems[0] ?? null);

  const [activeCompanyId, setActiveCompanyId] =
    useState<string | null>('comp_amazon');

  const [activeSubjectId, setActiveSubjectId] =
    useState<string | null>('dbms');

  const [searchQuery, setSearchQuery] = useState<string>('');

  const [solvedProblemIds, setSolvedProblemIds] = useState<string[]>(
    () => storageService.getSolvedProblemIds()
  );

  const streakDays = user?.streakDays ?? 0;

  /*
   * Plain text is intentional here.
   * Navbar already displays an icon, so notification strings do not
   * need emoji characters that may break under Windows encoding.
   */
  const notifications: string[] = [
    streakDays > 0
      ? `${streakDays}-day streak achieved. Keep going!`
      : 'Solve a problem today to start your streak.',
    'New mock test "TCS NQT National Qualifier" is live.',
    'Amazon updated its hiring pattern for the 2026 batch.',
    'You moved up 2 places in the college leaderboard.',
  ];

  /*
   * Apply theme immediately to the document and save it locally.
   * If the user is authenticated, also save it in the backend.
   */
  useEffect(() => {
    localStorage.setItem('prepverse_theme', theme);

    document.documentElement.classList.toggle(
      'dark',
      theme === 'dark'
    );

    if (getToken()) {
      apiFetch('/api/users/me', {
        method: 'PUT',
        body: JSON.stringify({ theme }),
      }).catch(() => {
        // Local theme still works if the backend update fails.
      });
    }
  }, [theme]);

  /*
   * Refresh the profile from the Java backend whenever a valid JWT
   * is available.
   */
  useEffect(() => {
    let mounted = true;

    authService
      .fetchMe()
      .then((freshUser) => {
        if (!mounted || !freshUser) {
          return;
        }

        setUser(freshUser);

        if (
          freshUser.theme === 'light' ||
          freshUser.theme === 'dark'
        ) {
          setThemeState(freshUser.theme);
        }
      })
      .catch(() => {
        // Existing local session remains available if refresh fails.
      });

    return () => {
      mounted = false;
    };
  }, []);

  /*
   * If the backend rejects an expired or invalid JWT, clear the
   * current user and return to the landing page.
   */
  useEffect(() => {
    return onUnauthorized(() => {
      setUser(null);
      setActiveTab('landing');
    });
  }, []);

  const loginDemoUser = async (): Promise<void> => {
    const demoUser = await authService.demoLogin();

    setUser(demoUser);

    if (
      demoUser.theme === 'light' ||
      demoUser.theme === 'dark'
    ) {
      setThemeState(demoUser.theme);
    }

    setActiveTab('dashboard');

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const setTheme = (mode: ThemeMode): void => {
    setThemeState(mode);
  };

  const toggleTheme = (): void => {
    setThemeState((currentTheme) =>
      currentTheme === 'dark' ? 'light' : 'dark'
    );
  };

  const navigate = (
    tab: string,
    extraId?: string
  ): void => {
    setActiveTab(tab);

    if (extraId) {
      if (tab === 'companies') {
        setActiveCompanyId(extraId);
      }

      if (tab === 'core-cs') {
        setActiveSubjectId(extraId);
      }
    }

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const openProblemInArena = (
    problem: Problem
  ): void => {
    setCurrentProblem(problem);
    setActiveTab('compiler');

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const openCompanyDetail = (
    companyId: string
  ): void => {
    setActiveCompanyId(companyId);
    setActiveTab('companies');

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const openSubjectDetail = (
    subjectId: string
  ): void => {
    setActiveSubjectId(subjectId);
    setActiveTab('core-cs');

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const markProblemSolved = (
    problemId: string,
    code: string,
    language: string
  ): void => {
    storageService.markProblemSolved(
      problemId,
      code,
      language
    );

    const updatedSolvedIds =
      storageService.getSolvedProblemIds();

    setSolvedProblemIds(updatedSolvedIds);

    if (!user) {
      return;
    }

    const currentScore = user.prepVerseScore ?? 0;
    const currentXp = user.xp ?? 0;

    const newScore = Math.min(
      1000,
      currentScore + 5
    );

    const newReadiness = Math.min(
      100,
      Math.floor(newScore / 10)
    );

    const updatedUser: AppUser = {
      ...user,
      problemsSolved: updatedSolvedIds.length,
      prepVerseScore: newScore,
      placementReadiness: newReadiness,
      xp: currentXp + 100,
    };

    setUser(updatedUser);

    /*
     * Save in the background. The UI is updated immediately, even if
     * the backend takes longer to respond.
     */
    Promise.resolve(
      authService.updateProfile(updatedUser)
    ).catch(() => {
      // Local solved state remains saved through storageService.
    });
  };

  const logout = (): void => {
    authService.logout();

    setUser(null);
    setSearchQuery('');
    setCurrentProblem(mockProblems[0] ?? null);
    setActiveTab('landing');

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const solvedCount = solvedProblemIds.length;

  const prepVerseScore =
    user?.prepVerseScore ?? 742;

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        theme,
        activeTab,
        currentProblem,
        activeCompanyId,
        activeSubjectId,
        searchQuery,
        notifications,
        solvedCount,
        prepVerseScore,

        setUser,
        setTheme,
        toggleTheme,
        navigate,
        openProblemInArena,
        openCompanyDetail,
        openSubjectDetail,
        setSearchQuery,
        markProblemSolved,
        loginDemoUser,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error(
      'useApp must be used within an AppProvider'
    );
  }

  return context;
};