import React from 'react';
import {
  LayoutDashboard, BarChart3, Code2, Terminal, Brain, FileCheck2,
  BookOpen, Building2, Users, Bot, CalendarCheck, FileText, Trophy,
  User, Settings, Shield, LogOut,
} from 'lucide-react';

import { useApp } from '../context/AppContext';
import { cn, Progress } from './ui';

type Item = { id: string; label: string; icon: React.ElementType; badge?: string };
type Group = { label: string; items: Item[] };

const GROUPS: Group[] = [
  { label: 'Overview', items: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ]},
  { label: 'Practice', items: [
    { id: 'dsa', label: 'DSA Practice', icon: Code2 },
    { id: 'compiler', label: 'Code Arena', icon: Terminal },
    { id: 'aptitude', label: 'Aptitude', icon: Brain },
    { id: 'mock-tests', label: 'Mock Tests', icon: FileCheck2 },
  ]},
  { label: 'Learn', items: [
    { id: 'core-cs', label: 'Core CS', icon: BookOpen },
    { id: 'companies', label: 'Companies', icon: Building2 },
    { id: 'interview', label: 'Interview Prep', icon: Users },
    { id: 'ai-mentor', label: 'AI Mentor', icon: Bot, badge: 'AI' },
  ]},
  { label: 'Career', items: [
    { id: 'study-plan', label: 'Study Plan', icon: CalendarCheck },
    { id: 'resume', label: 'Resume Builder', icon: FileText },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
  ]},
];

type NavButtonProps = { item: Item; active: boolean; onSelect: (id: string) => void };

const NavButton: React.FC<NavButtonProps> = ({ item, active, onSelect }) => {
  const Icon = item.icon;

  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] transition-colors',
        active ? 'bg-brand/15 font-bold text-fg' : 'font-medium text-muted hover:bg-surface-3 hover:text-fg'
      )}
    >
      {active && (
        <span className="absolute -left-[11px] bottom-2 top-2 w-[3px] rounded-r bg-brand shadow-[0_0_12px_var(--t)]" />
      )}
      <Icon className={cn('h-[15.5px] w-[15.5px] shrink-0', active ? 'text-brand' : 'text-muted group-hover:text-fg')} />
      <span className="flex-1 text-left">{item.label}</span>
      {item.badge && (
        <span className="bg-grad rounded-md px-1.5 py-0.5 text-[9.5px] font-bold tracking-wide text-white">
          {item.badge}
        </span>
      )}
    </button>
  );
};

export const Sidebar: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { activeTab, navigate, logout, user } = useApp();

  const account: Item[] = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];
  if (user?.role === 'admin') {
    account.unshift({ id: 'admin', label: 'Admin Panel', icon: Shield });
  }

  const readiness = user?.placementReadiness ?? 74;

  const go = (id: string) => {
    navigate(id);
    onClose();
  };

  const isActive = (id: string) =>
    activeTab === id || (id === 'resume' && activeTab === 'resume-builder');

  return (
    <>
      {isOpen && <div className="fixed inset-0 z-40 bg-bg/70 lg:hidden" onClick={onClose} />}

      <aside
        className={cn(
          'fixed bottom-0 left-0 top-0 z-50 flex w-64 flex-col border-r border-border bg-surface px-2.5 py-4',
          'transition-transform duration-300 ease-in-out',
          'lg:sticky lg:top-4 lg:z-auto lg:max-h-[calc(100vh-6rem)] lg:translate-x-0 lg:rounded-2xl lg:border',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Brand */}
        <button type="button" onClick={() => go('dashboard')} className="mb-2 flex items-center gap-2.5 px-2 pb-3 text-left">
          <div className="bg-grad grid h-[34px] w-[34px] shrink-0 place-items-center rounded-xl text-[15px] font-black text-white shadow-[var(--shadow-glow)]">
            P
          </div>
          <div>
            <div className="text-[15.5px] font-extrabold tracking-[-0.03em] text-fg">PrepVerse</div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.09em] text-muted">Placement OS</div>
          </div>
        </button>

        {/* Groups */}
        <nav className="custom-scrollbar flex-1 space-y-0.5 overflow-y-auto pr-1">
          {GROUPS.map((group) => (
            <div key={group.label}>
              <div className="px-2.5 pb-1.5 pt-3.5 text-[10px] font-bold uppercase tracking-[0.12em] text-muted/80">
                {group.label}
              </div>
              {group.items.map((item) => (
                <NavButton key={item.id} item={item} active={isActive(item.id)} onSelect={go} />
              ))}
            </div>
          ))}
        </nav>

        {/* Deadline widget */}
        <div
          className="mx-1.5 mt-3 rounded-2xl border border-brand/25 p-3.5"
          style={{
            background:
              'linear-gradient(140deg, color-mix(in srgb, var(--t) 14%, var(--s1)), color-mix(in srgb, var(--v) 10%, var(--s1)))',
          }}
        >
          <div className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-brand">Next drive · 47 days</div>
          <div className="mt-1.5 text-[13.5px] font-bold">Amazon on-campus</div>
          <Progress value={readiness} className="mt-2.5" />
          <div className="mono mt-2 flex justify-between text-[11px] text-muted">
            <span>{readiness}% ready</span>
            <span>Target 85%</span>
          </div>
        </div>

        {/* Account */}
        <div className="mt-3 space-y-0.5 border-t border-border pt-3">
          {account.map((item) => (
            <NavButton key={item.id} item={item} active={isActive(item.id)} onSelect={go} />
          ))}
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium text-rose transition-colors hover:bg-rose/10"
          >
            <LogOut className="h-[15.5px] w-[15.5px]" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;