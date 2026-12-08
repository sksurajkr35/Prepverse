import React, { useState } from 'react';
import { Menu, Search, Flame, Sun, Moon, Bell, CheckCircle2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Avatar, cn } from './ui';

export const Navbar: React.FC<{ onMenuClick: () => void }> = ({ onMenuClick }) => {
  const { user, theme, toggleTheme, notifications, navigate } = useApp();
  const [showNotifs, setShowNotifs] = useState(false);
  const hasNotifs = notifications.length > 0;

  const openPalette = () => window.dispatchEvent(new CustomEvent('pv:command'));

  return (
    <header className="sticky top-0 z-30 flex h-[60px] items-center justify-between gap-3 border-b border-border bg-surface/80 px-4 backdrop-blur-md md:px-6">
      <div className="flex max-w-xl flex-1 items-center gap-3">
        <button onClick={onMenuClick} aria-label="Open menu"
                className="rounded-xl p-2 text-muted transition-colors hover:bg-surface-2 hover:text-fg lg:hidden">
          <Menu className="h-5 w-5" />
        </button>

        <button onClick={openPalette}
                className="flex w-full max-w-md items-center gap-2.5 rounded-xl border border-border bg-surface-2 px-3 py-2 text-left text-[13px] text-muted transition-colors hover:border-brand hover:text-fg-2">
          <Search className="h-4 w-4" />
          <span className="flex-1 truncate">Search problems, companies, topics…</span>
          <kbd className="mono hidden rounded border border-border bg-surface-3 px-1.5 py-0.5 text-[10px] text-muted sm:inline">⌘K</kbd>
        </button>
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        {/* Streak */}
        <div className="mono hidden h-[34px] items-center gap-1.5 rounded-xl border border-border bg-surface px-3 text-[12px] font-bold text-amber sm:flex">
          <Flame className="h-[13px] w-[13px] fill-amber text-amber" />{user?.streakDays ?? 12}
        </div>

        {/* Theme */}
        <button onClick={toggleTheme} aria-label="Toggle theme"
                className="grid h-[34px] w-[34px] place-items-center rounded-xl border border-border bg-surface text-muted transition-colors hover:border-border-2 hover:text-fg">
          {theme === 'dark' ? <Sun className="h-[15px] w-[15px]" /> : <Moon className="h-[15px] w-[15px]" />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button onClick={() => setShowNotifs((v) => !v)} aria-label="Notifications"
                  className="relative grid h-[34px] w-[34px] place-items-center rounded-xl border border-border bg-surface text-muted transition-colors hover:border-border-2 hover:text-fg">
            <Bell className="h-[15px] w-[15px]" />
            {hasNotifs && <span className="absolute right-[7px] top-[7px] h-[6px] w-[6px] rounded-full bg-rose shadow-[0_0_8px_var(--ro)]" />}
          </button>

          {showNotifs && (
            <div className="animate-fade-up absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between border-b border-border bg-surface-2 px-4 py-3">
                <span className="text-[13px] font-bold">Notifications</span>
                <button onClick={() => setShowNotifs(false)} className="text-muted hover:text-fg"><X className="h-4 w-4" /></button>
              </div>
              <div className="custom-scrollbar max-h-72 divide-y divide-border overflow-y-auto">
                {notifications.map((n, i) => (
                  <div key={i} className="flex items-start gap-2.5 px-4 py-3 transition-colors hover:bg-surface-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <p className="text-[12.5px] leading-snug text-fg-2">{n}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <button onClick={() => navigate('profile')}
                className="flex items-center gap-2 rounded-xl border border-border bg-surface py-1 pl-1 pr-3 text-left transition-colors hover:border-border-2 hover:bg-surface-2">
          <Avatar name={user?.name || 'Suraj R'} src={user?.avatarUrl} size={28} />
          <div className="hidden sm:block">
            <div className="text-[12px] font-bold leading-none">{user?.name || 'Suraj R'}</div>
            <div className="mt-0.5 text-[10.5px] font-medium leading-tight text-brand">{user?.targetRole || 'SDE Prep'}</div>
          </div>
        </button>
      </div>
    </header>
  );
};