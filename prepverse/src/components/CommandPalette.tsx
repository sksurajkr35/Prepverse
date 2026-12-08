import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, CornerDownLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { cn, Badge } from './ui';

const PAGES: { id: string; label: string; group: string }[] = [
  { id: 'dashboard', label: 'Dashboard', group: 'Overview' },
  { id: 'analytics', label: 'Analytics', group: 'Overview' },
  { id: 'dsa', label: 'DSA Practice', group: 'Practice' },
  { id: 'compiler', label: 'Code Arena', group: 'Practice' },
  { id: 'aptitude', label: 'Aptitude', group: 'Practice' },
  { id: 'mock-tests', label: 'Mock Tests', group: 'Practice' },
  { id: 'core-cs', label: 'Core CS', group: 'Learn' },
  { id: 'companies', label: 'Companies', group: 'Learn' },
  { id: 'interview', label: 'Interview Prep', group: 'Learn' },
  { id: 'ai-mentor', label: 'AI Mentor', group: 'Learn' },
  { id: 'study-plan', label: 'Study Plan', group: 'Career' },
  { id: 'resume', label: 'Resume Builder', group: 'Career' },
  { id: 'leaderboard', label: 'Leaderboard', group: 'Career' },
  { id: 'profile', label: 'Profile', group: 'Account' },
  { id: 'settings', label: 'Settings', group: 'Account' },
];

export const CommandPalette: React.FC = () => {
  const { navigate } = useApp();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(
    () => PAGES.filter((p) => p.label.toLowerCase().includes(q.toLowerCase())),
    [q]
  );

  useEffect(() => {
    const toggle = () => setOpen((v) => !v);
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen((v) => !v); }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('pv:command', toggle);
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('pv:command', toggle); window.removeEventListener('keydown', key); };
  }, []);

  useEffect(() => { if (open) { setQ(''); setSel(0); setTimeout(() => inputRef.current?.focus(), 30); } }, [open]);
  useEffect(() => { setSel(0); }, [q]);

  if (!open) return null;

  const run = (id: string) => { navigate(id); setOpen(false); };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    if (e.key === 'Enter' && results[sel]) run(results[sel].id);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/65 pt-[12vh]"
         onClick={() => setOpen(false)}>
      <div onClick={(e) => e.stopPropagation()}
           className="animate-fade-up hairline w-[min(540px,92vw)] overflow-hidden rounded-2xl shadow-[var(--shadow-glow)]">
        <div className="flex items-center gap-3 border-b border-border px-4 py-4">
          <Search className="h-4 w-4 text-muted" />
          <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey}
                 placeholder="Search problems, pages, companies…"
                 className="flex-1 bg-transparent text-[15px] text-fg outline-none placeholder:text-muted" />
          <kbd className="mono rounded border border-border bg-surface-3 px-1.5 py-0.5 text-[10px] text-muted">ESC</kbd>
        </div>
        <div className="custom-scrollbar max-h-[320px] overflow-y-auto py-2">
          {results.length === 0 && <div className="px-4 py-6 text-center text-[13px] text-muted">No matches</div>}
          {results.map((r, i) => (
            <button key={r.id} onMouseEnter={() => setSel(i)} onClick={() => run(r.id)}
                    className={cn('flex w-full items-center gap-3 px-4 py-2.5 text-left text-[13.5px] font-medium',
                                  i === sel ? 'bg-surface-3' : 'hover:bg-surface-2')}>
              <Badge tone="brand">Go</Badge>
              <span className="flex-1">{r.label}</span>
              <span className="text-[12px] text-muted">{r.group}</span>
              {i === sel && <CornerDownLeft className="h-3.5 w-3.5 text-muted" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};