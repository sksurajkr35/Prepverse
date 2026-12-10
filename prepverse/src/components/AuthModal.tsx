import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  GraduationCap,
  Loader2,
  Lock,
  Mail,
  User as UserIcon,
  X,
  Zap,
} from 'lucide-react';

import { useApp } from '../context/AppContext';
import { authService, getAuthErrorMessage } from '../services/authService';
import { Button, Label, cn } from './ui';

type Mode = 'login' | 'signup';
type ServerState = 'checking' | 'online' | 'offline';

type AuthModalProps = {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: Mode;
};

const DEMO_EMAIL = 'demo@prepverse.com';
const DEMO_PASSWORD = 'demo1234';

const FIELD =
  'w-full rounded-xl border border-border bg-surface-2 py-2.5 pl-10 pr-3 text-[13.5px] text-fg outline-none transition-colors placeholder:text-muted focus:border-brand';

const PLAIN_FIELD =
  'w-full rounded-xl border border-border bg-surface-2 px-3 py-2.5 text-[13.5px] text-fg outline-none transition-colors placeholder:text-muted focus:border-brand';

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode = 'login',
}) => {
  const { setUser, navigate, loginDemoUser } = useApp();

  const [mode, setMode] = useState<Mode>(initialMode);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [server, setServer] = useState<ServerState>('checking');

  const [name, setName] = useState('');
  const [email, setEmail] = useState(DEMO_EMAIL);
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [college, setCollege] = useState('');
  const [graduationYear, setGraduationYear] = useState('2026');
  const [targetRole, setTargetRole] = useState('SDE Intern');
  const [preferredLanguage, setPreferredLanguage] = useState('Java');

  const resetFor = (next: Mode): void => {
    setMode(next);
    setErrorMsg(null);
    setInfoMsg(null);
    if (next === 'signup') {
      setEmail('');
      setPassword('');
    } else {
      setEmail(DEMO_EMAIL);
      setPassword(DEMO_PASSWORD);
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    // initialMode is always Mode here (default = 'login'), so this is safe
    resetFor(initialMode);
    setServer('checking');

    let alive = true;
    authService.isServerOnline().then((ok) => {
      if (alive) setServer(ok ? 'online' : 'offline');
    });

    return () => {
      alive = false;
    };
    // resetFor is stable; initialMode and isOpen are the real deps
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialMode]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (event: React.FormEvent): Promise<void> => {
    event.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setInfoMsg(null);

    try {
      const user =
        mode === 'login'
          ? await authService.login(email, password)
          : await authService.signup({
              name: name.trim() || email.split('@')[0],
              email,
              college: college.trim() || 'Not specified',
              branch: 'Computer Science & Engineering',
              graduationYear: Number.parseInt(graduationYear, 10) || 2026,
              targetRole,
              preferredLanguage,
              password,
            });

      setUser(user);
      onClose();
      navigate('dashboard');
    } catch (err: unknown) {
      const status = (err as { status?: number })?.status;

      if (mode === 'signup' && status === 409) {
        setMode('login');
        setPassword('');
        setInfoMsg('This email is already registered. Enter your password to sign in.');
      } else {
        setErrorMsg(getAuthErrorMessage(err, mode));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGuest = async (): Promise<void> => {
    setLoading(true);
    setErrorMsg(null);
    setInfoMsg(null);
    try {
      await loginDemoUser();
      onClose();
    } catch (err: unknown) {
      setErrorMsg(getAuthErrorMessage(err, 'login'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="animate-fade-up hairline custom-scrollbar max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl shadow-[var(--shadow-glow)]">

        {/* Header */}
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <div className="bg-grad grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm font-black text-white shadow-[var(--shadow-glow)]">
            P
          </div>
          <div className="min-w-0">
            <div className="text-[15px] font-black tracking-[-0.025em]">
              {mode === 'login' ? 'Welcome back' : 'Create your account'}
            </div>
            <div className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-muted">
              <span
                className={cn(
                  'h-2 w-2 rounded-full',
                  server === 'online'
                    ? 'bg-brand'
                    : server === 'offline'
                      ? 'bg-rose'
                      : 'bg-amber'
                )}
              />
              {server === 'online'
                ? 'Server online'
                : server === 'offline'
                  ? 'Server offline'
                  : 'Checking server...'}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="ml-auto rounded-lg p-1.5 text-muted transition-colors hover:bg-surface-2 hover:text-fg"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mode tabs */}
        <div className="grid grid-cols-2 gap-1 border-b border-border bg-surface-2 p-1">
          {(['login', 'signup'] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => resetFor(item)}
              className={cn(
                'rounded-lg py-2 text-[12.5px] font-bold transition-colors',
                mode === item
                  ? 'bg-surface text-fg shadow-sm'
                  : 'text-muted hover:text-fg'
              )}
            >
              {item === 'login' ? 'Sign in' : 'Register'}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3 px-5 py-5">
          {server === 'offline' && (
            <div className="rounded-xl border border-amber/30 bg-amber/10 px-3 py-2.5 text-[12px] font-semibold leading-5 text-amber">
              Backend offline. Run <span className="mono">cd backend</span> then{' '}
              <span className="mono">docker compose up</span>, or use guest demo below.
            </div>
          )}

          {mode === 'signup' && (
            <>
              <div>
                <Label>Full name</Label>
                <div className="relative mt-1.5">
                  <UserIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Suraj Kumar"
                    autoComplete="name"
                    className={FIELD}
                  />
                </div>
              </div>

              <div>
                <Label>College</Label>
                <div className="relative mt-1.5">
                  <GraduationCap className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    value={college}
                    onChange={(event) => setCollege(event.target.value)}
                    placeholder="Your college name"
                    className={FIELD}
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <Label>Email</Label>
            <div className="relative mt-1.5">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@college.edu"
                autoComplete="email"
                className={FIELD}
              />
            </div>
          </div>

          <div>
            <Label>Password</Label>
            <div className="relative mt-1.5">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="password"
                required
                minLength={mode === 'signup' ? 6 : undefined}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder={mode === 'signup' ? 'At least 6 characters' : '••••••••'}
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                className={FIELD}
              />
            </div>
          </div>

          {mode === 'signup' && (
            <div className="grid grid-cols-3 gap-2">
              <div>
                <Label>Grad year</Label>
                <input
                  type="number"
                  value={graduationYear}
                  onChange={(event) => setGraduationYear(event.target.value)}
                  className={cn(PLAIN_FIELD, 'mt-1.5')}
                />
              </div>
              <div>
                <Label>Role</Label>
                <select
                  value={targetRole}
                  onChange={(event) => setTargetRole(event.target.value)}
                  className={cn(PLAIN_FIELD, 'mt-1.5')}
                >
                  <option>SDE Intern</option>
                  <option>SDE-1</option>
                  <option>Data Analyst</option>
                  <option>Service Based</option>
                </select>
              </div>
              <div>
                <Label>Language</Label>
                <select
                  value={preferredLanguage}
                  onChange={(event) => setPreferredLanguage(event.target.value)}
                  className={cn(PLAIN_FIELD, 'mt-1.5')}
                >
                  <option>Java</option>
                  <option>C++</option>
                  <option>Python</option>
                  <option>JavaScript</option>
                </select>
              </div>
            </div>
          )}

          {infoMsg && (
            <div className="rounded-xl border border-brand/30 bg-brand/10 px-3 py-2.5 text-[12.5px] font-semibold text-brand">
              {infoMsg}
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl border border-rose/30 bg-rose/10 px-3 py-2.5 text-[12.5px] font-semibold text-rose">
              {errorMsg}
            </div>
          )}

          <Button
            type="submit"
            disabled={loading || server === 'offline'}
            className="w-full"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ArrowRight className="h-4 w-4" />
            )}
            {mode === 'login' ? 'Sign in to dashboard' : 'Create account'}
          </Button>

          <div className="flex items-center gap-3 py-1">
            <span className="h-px flex-1 bg-border" />
            <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
              or
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>

          <Button
            type="button"
            variant="secondary"
            disabled={loading}
            onClick={handleGuest}
            className="w-full"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Zap className="h-4 w-4 text-brand" />
            )}
            Continue as guest
          </Button>

          {mode === 'login' && (
            <p className="pt-1 text-center text-[11.5px] text-muted">
              Demo credentials:{' '}
              <span className="mono text-fg-2">{DEMO_EMAIL}</span> /{' '}
              <span className="mono text-fg-2">{DEMO_PASSWORD}</span>
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default AuthModal;