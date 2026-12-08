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
import { authService } from '../services/authService';
import { Button, Label, cn } from './ui';

type Mode = 'login' | 'signup';

type AuthModalProps = {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: Mode;
};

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

  const [name, setName] = useState('');
  const [email, setEmail] = useState('demo@prepverse.com');
  const [password, setPassword] = useState('demo1234');
  const [college, setCollege] = useState('');
  const [graduationYear, setGraduationYear] = useState('2026');
  const [targetRole, setTargetRole] = useState('SDE Intern');
  const [preferredLanguage, setPreferredLanguage] = useState('Java');

  // Jab bhi modal khule, sahi tab (login / signup) dikhe
  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setErrorMsg(null);
    }
  }, [isOpen, initialMode]);

  // ESC dabane par modal band
  useEffect(() => {
    if (!isOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const switchMode = (next: Mode) => {
    setMode(next);
    setErrorMsg(null);

    if (next === 'signup') {
      setEmail('');
      setPassword('');
    } else {
      setEmail('demo@prepverse.com');
      setPassword('demo1234');
    }
  };

  const finish = () => {
    onClose();
    navigate('dashboard');
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      if (mode === 'login') {
        const user = await authService.login(email.trim(), password);
        setUser(user);
      } else {
        const user = await authService.signup({
          name: name.trim() || email.split('@')[0],
          email: email.trim(),
          college: college.trim() || 'Not specified',
          branch: 'Computer Science & Engineering',
          graduationYear: Number.parseInt(graduationYear, 10) || 2026,
          targetRole,
          preferredLanguage,
          password,
        });
        setUser(user);
      }

      finish();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : '';
      setErrorMsg(
        message ||
          (mode === 'login'
            ? 'Email ya password galat hai. Guest demo try karo.'
            : 'Account nahi ban paya. Shayad yeh email pehle se registered hai.')
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGuest = async () => {
    setLoading(true);
    setErrorMsg(null);

    try {
      await loginDemoUser();
      onClose();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : '';
      setErrorMsg(message || 'Demo login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="animate-fade-up hairline w-full max-w-md overflow-hidden rounded-2xl shadow-[var(--shadow-glow)]"
      >
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <div className="bg-grad grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm font-black text-white shadow-[var(--shadow-glow)]">
            P
          </div>
          <div className="min-w-0">
            <div className="text-[15px] font-black tracking-[-0.025em]">
              {mode === 'login' ? 'Welcome back' : 'Create your account'}
            </div>
            <div className="text-[12px] text-muted">
              {mode === 'login'
                ? 'Sign in to continue preparing'
                : 'Start your placement prep in 30 seconds'}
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

        {/* Tabs */}
        <div className="grid grid-cols-2 gap-1 border-b border-border bg-surface-2 p-1">
          {(['login', 'signup'] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => switchMode(item)}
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
                placeholder="••••••••"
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

          {errorMsg && (
            <div className="rounded-xl border border-rose/30 bg-rose/10 px-3 py-2.5 text-[12.5px] font-semibold text-rose">
              {errorMsg}
            </div>
          )}

          <Button type="submit" disabled={loading} className="w-full">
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
            <Zap className="h-4 w-4 text-brand" />
            Continue as guest
          </Button>

          {mode === 'login' && (
            <p className="pt-1 text-center text-[11.5px] text-muted">
              Demo login: <span className="mono text-fg-2">demo@prepverse.com</span> /{' '}
              <span className="mono text-fg-2">demo1234</span>
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default AuthModal;