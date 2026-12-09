import { User } from '../types';
import { currentUserMock } from '../data/mockData';
import { ApiError, apiFetch, getToken, setToken, setRefreshToken, isNetworkError } from './api';
import { storageService } from './storageService';

const AUTH_STORAGE_KEY = 'prepverse_auth_user';
const DEMO_EMAIL = 'demo@prepverse.com';
const DEMO_PASSWORD = 'demo1234';

interface AuthResponse {
  token: string;
  refreshToken?: string;
  user: User;
}

function cacheUser(user: User): void {
  try {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  } catch {
    // ignore
  }
}

/** Persists a fresh session pair (access + rotating refresh token). */
function storeSession(data: AuthResponse): void {
  setToken(data.token);
  setRefreshToken(data.refreshToken ?? null);
  cacheUser(data.user);
}

/** Fields the Java backend accepts on PUT /api/users/me. */
function editableFields(u: Partial<User>): Record<string, unknown> {
  return {
    name: u.name,
    college: u.college,
    branch: u.branch,
    graduationYear: u.graduationYear,
    targetRole: u.targetRole,
    preferredLanguage: u.preferredLanguage,
    avatarUrl: u.avatarUrl,
    githubUrl: u.githubUrl,
    leetcodeUrl: u.leetcodeUrl,
    linkedinUrl: u.linkedinUrl,
    codechefUrl: u.codechefUrl
  };
}

/** Turns any auth failure into a clear, user-facing message. */
export function getAuthErrorMessage(err: unknown, mode: 'login' | 'signup'): string {
  if (isNetworkError(err)) {
    return 'Cannot reach the server. Start the backend (cd backend, docker compose up) or use "Continue as guest".';
  }

  if (err instanceof ApiError) {
    if (err.status === 401) return 'Incorrect email or password.';
    if (err.status === 409) return 'This email is already registered. Please sign in instead.';
    if (err.status === 429) return `Too many attempts. Try again in ${err.retryAfter ?? 60} seconds.`;
    if (err.status === 400) {
      const generic = !err.message || err.message.startsWith('Request failed') || err.message === 'Bad Request';
      return generic ? 'Please check your details: a valid email and a password of at least 6 characters.' : err.message;
    }
    if (err.message && !err.message.startsWith('Request failed')) return err.message;
  }

  return mode === 'login' ? 'Could not sign you in. Please try again.' : 'Could not create your account. Please try again.';
}

export const authService = {
  getToken,

  getCurrentUser(): User | null {
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored) as User;
      }
    } catch {
      // ignore
    }
    return null;
  },

  isLoggedIn(): boolean {
    return this.getCurrentUser() !== null;
  },

  /**
   * Email + password login against the Java backend.
   * No offline fallback: a wrong password must never open the dashboard.
   */
  async login(email: string, password: string): Promise<User> {
    const cleanEmail = email.trim().toLowerCase();

    try {
      const data = await apiFetch<AuthResponse>('/api/auth/login', {
        method: 'POST',
        auth: false,
        body: JSON.stringify({ email: cleanEmail, password })
      });
      storeSession(data);
      await storageService.syncAllFromServer().catch(() => {});
      return data.user;
    } catch (err) {
      // Fresh database: demo account is created only on first /api/auth/demo call.
      if (
        err instanceof ApiError &&
        err.status === 401 &&
        cleanEmail === DEMO_EMAIL &&
        password === DEMO_PASSWORD
      ) {
        return this.demoLogin();
      }
      throw err;
    }
  },

  /** Register a new student in MySQL. No offline fake accounts. */
  async signup(signupData: {
    name: string;
    email: string;
    college: string;
    branch: string;
    graduationYear: number;
    targetRole: string;
    preferredLanguage: string;
    password: string;
  }): Promise<User> {
    const data = await apiFetch<AuthResponse>('/api/auth/register', {
      method: 'POST',
      auth: false,
      body: JSON.stringify({ ...signupData, email: signupData.email.trim().toLowerCase() })
    });
    storeSession(data);
    await storageService.syncAllFromServer().catch(() => {});
    return data.user;
  },

  /** One-click demo access. Works offline with a local mock user. */
  async demoLogin(): Promise<User> {
    try {
      const data = await apiFetch<AuthResponse>('/api/auth/demo', {
        method: 'POST',
        auth: false
      });
      storeSession(data);
      await storageService.syncAllFromServer().catch(() => {});
      return data.user;
    } catch (err) {
      if (isNetworkError(err)) {
        const demoUser = { ...currentUserMock };
        setToken(null);
        setRefreshToken(null);
        cacheUser(demoUser);
        return demoUser;
      }
      throw err;
    }
  },

  /** Quick server reachability check used by the login modal. */
  async isServerOnline(): Promise<boolean> {
    try {
      await apiFetch<unknown>('/api/health', { auth: false });
      return true;
    } catch (err) {
      return !isNetworkError(err);
    }
  },

  /** Refresh the cached profile from GET /api/users/me (no-op when offline). */
  async fetchMe(): Promise<User | null> {
    if (!getToken()) {
      return this.getCurrentUser();
    }
    try {
      const me = await apiFetch<User>('/api/users/me');
      cacheUser(me);
      await storageService.syncAllFromServer().catch(() => {});
      return me;
    } catch {
      return this.getCurrentUser();
    }
  },

  /** Update profile locally + on the server (falls back to local-only offline). */
  async updateProfile(updates: Partial<User>): Promise<User> {
    const current = this.getCurrentUser() || currentUserMock;
    const updated: User = { ...current, ...updates };
    cacheUser(updated);
    if (!getToken()) {
      return updated;
    }
    try {
      const saved = await apiFetch<User>('/api/users/me', {
        method: 'PUT',
        body: JSON.stringify(editableFields(updates))
      });
      const merged: User = {
        ...saved,
        prepVerseScore: updated.prepVerseScore,
        placementReadiness: updated.placementReadiness,
        problemsSolved: updated.problemsSolved,
        xp: updated.xp
      };
      cacheUser(merged);
      return merged;
    } catch {
      return updated;
    }
  },

  /** Revokes the server session (best-effort) and clears local auth state. */
  logout(): void {
    if (getToken()) {
      apiFetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
    }
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // ignore
    }
    setToken(null);
    setRefreshToken(null);
  }
};