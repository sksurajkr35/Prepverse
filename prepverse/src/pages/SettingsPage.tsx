import React, { useState } from 'react';
import {
  Bell,
  CheckCircle2,
  Github,
  Linkedin,
  Save,
  Settings,
  ShieldCheck,
  User,
} from 'lucide-react';

import { useApp } from '../context/AppContext';
import { authService } from '../services/authService';
import {
  Badge,
  Button,
  Card,
  Label,
  PageHeader,
  cn,
} from '../components/ui';

const FIELD =
  'w-full rounded-xl border border-border bg-surface-2 px-3 py-2.5 text-[13px] text-fg outline-none transition-colors placeholder:text-muted focus:border-brand';

export const SettingsPage: React.FC = () => {
  const { user, setUser, theme, toggleTheme } = useApp();

  const [formData, setFormData] = useState({
    name: user?.name || 'Suraj R',
    email: user?.email || 'suraj@example.com',
    college: user?.college || 'Your College',
    branch: user?.branch || 'Computer Science & Engineering',
    graduationYear: user?.graduationYear || 2026,
    targetRole: user?.targetRole || 'SDE Intern',
    preferredLanguage: user?.preferredLanguage || 'Java',
    githubUrl: user?.githubUrl || '',
    leetcodeUrl: user?.leetcodeUrl || '',
    linkedinUrl: user?.linkedinUrl || '',
  });

  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const set = (key: keyof typeof formData, value: string | number) => {
    setFormData((current) => ({ ...current, [key]: value }));
  };

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!user) return;

    setSaving(true);

    try {
      const updated = await authService.updateProfile(formData);
      setUser(updated);
      setSaved(true);
    } catch {
      setUser({
        ...user,
        ...formData,
      });
      setSaved(true);
    } finally {
      setSaving(false);
      window.setTimeout(() => setSaved(false), 3000);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        crumb="Account / Settings"
        title={
          <>
            Account and <span className="text-grad">platform settings</span>
          </>
        }
        sub="Manage personal details, placement preferences, coding profile links, theme and notification defaults."
        actions={
          <Button form="settings-form" type="submit" disabled={saving}>
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save settings'}
          </Button>
        }
      />

      {saved && (
        <Card className="border-brand/30 bg-brand/10">
          <div className="flex items-center gap-2 text-[13px] font-bold text-brand">
            <CheckCircle2 className="h-4 w-4" />
            Changes saved successfully.
          </div>
        </Card>
      )}

      <form id="settings-form" onSubmit={handleSave} className="grid gap-3 xl:grid-cols-[1fr_340px]">
        <div className="space-y-3">
          <Card>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <div className="text-[15px] font-black tracking-[-0.02em]">
                  Personal information
                </div>
                <p className="mt-1 text-[12.5px] text-fg-2">
                  Used across dashboard, resume and leaderboard.
                </p>
              </div>
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-brand/15 text-brand">
                <User className="h-5 w-5" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Full name</Label>
                <input
                  value={formData.name}
                  onChange={(event) => set('name', event.target.value)}
                  className={cn(FIELD, 'mt-1.5')}
                />
              </div>

              <div>
                <Label>Email address</Label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(event) => set('email', event.target.value)}
                  className={cn(FIELD, 'mt-1.5')}
                />
              </div>

              <div>
                <Label>College / university</Label>
                <input
                  value={formData.college}
                  onChange={(event) => set('college', event.target.value)}
                  className={cn(FIELD, 'mt-1.5')}
                />
              </div>

              <div>
                <Label>Branch</Label>
                <input
                  value={formData.branch}
                  onChange={(event) => set('branch', event.target.value)}
                  className={cn(FIELD, 'mt-1.5')}
                />
              </div>

              <div>
                <Label>Graduation year</Label>
                <input
                  type="number"
                  value={formData.graduationYear}
                  onChange={(event) =>
                    set('graduationYear', Number.parseInt(event.target.value, 10) || 2026)
                  }
                  className={cn(FIELD, 'mt-1.5')}
                />
              </div>

              <div>
                <Label>Target placement role</Label>
                <input
                  value={formData.targetRole}
                  onChange={(event) => set('targetRole', event.target.value)}
                  className={cn(FIELD, 'mt-1.5')}
                />
              </div>
            </div>
          </Card>

          <Card>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <div className="text-[15px] font-black tracking-[-0.02em]">
                  Coding profile links
                </div>
                <p className="mt-1 text-[12.5px] text-fg-2">
                  These links appear on your public profile and resume checklist.
                </p>
              </div>
              <Badge tone="brand">Recommended</Badge>
            </div>

            <div className="space-y-4">
              <div>
                <Label>GitHub URL</Label>
                <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-border bg-surface-2 px-3 py-2.5 focus-within:border-brand">
                  <Github className="h-4 w-4 text-muted" />
                  <input
                    value={formData.githubUrl}
                    onChange={(event) => set('githubUrl', event.target.value)}
                    placeholder="https://github.com/username"
                    className="w-full bg-transparent text-[13px] text-fg outline-none placeholder:text-muted"
                  />
                </div>
              </div>

              <div>
                <Label>LeetCode URL</Label>
                <input
                  value={formData.leetcodeUrl}
                  onChange={(event) => set('leetcodeUrl', event.target.value)}
                  placeholder="https://leetcode.com/username"
                  className={cn(FIELD, 'mt-1.5')}
                />
              </div>

              <div>
                <Label>LinkedIn URL</Label>
                <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-border bg-surface-2 px-3 py-2.5 focus-within:border-brand">
                  <Linkedin className="h-4 w-4 text-muted" />
                  <input
                    value={formData.linkedinUrl}
                    onChange={(event) => set('linkedinUrl', event.target.value)}
                    placeholder="https://linkedin.com/in/username"
                    className="w-full bg-transparent text-[13px] text-fg outline-none placeholder:text-muted"
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-3">
          <Card glow>
            <Label className="text-brand">Profile completeness</Label>
            <div className="mono mt-2 text-4xl font-bold tracking-[-0.06em] text-grad">
              82%
            </div>
            <p className="mt-2 text-[12.5px] leading-6 text-fg-2">
              Add real GitHub, LeetCode and LinkedIn links to increase recruiter trust.
            </p>
          </Card>

          <Card>
            <div className="mb-4 flex items-center gap-2">
              <Settings className="h-5 w-5 text-brand" />
              <div className="text-[15px] font-black tracking-[-0.02em]">
                Platform preferences
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label>Preferred coding language</Label>
                <select
                  value={formData.preferredLanguage}
                  onChange={(event) => set('preferredLanguage', event.target.value)}
                  className={cn(FIELD, 'mt-1.5')}
                >
                  <option>Java</option>
                  <option>Python</option>
                  <option>C++</option>
                  <option>JavaScript</option>
                  <option>Go</option>
                </select>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                className="flex w-full items-center justify-between rounded-2xl border border-border bg-surface-2 px-4 py-3 text-left transition-colors hover:border-brand/40"
              >
                <div>
                  <div className="text-[13px] font-bold">Theme</div>
                  <div className="mt-0.5 text-[12px] text-muted">
                    Current: {theme === 'dark' ? 'Dark' : 'Light'}
                  </div>
                </div>
                <Badge tone="violet">Toggle</Badge>
              </button>
            </div>
          </Card>

          <Card>
            <div className="mb-4 flex items-center gap-2">
              <Bell className="h-5 w-5 text-amber" />
              <div className="text-[15px] font-black tracking-[-0.02em]">
                Notifications
              </div>
            </div>

            <div className="space-y-2">
              {[
                'Daily practice reminder',
                'Mock test reminder',
                'Drive countdown alerts',
                'Leaderboard movement',
              ].map((item) => (
                <label
                  key={item}
                  className="flex items-center justify-between rounded-2xl border border-border bg-surface-2 px-4 py-3"
                >
                  <span className="text-[12.5px] font-semibold">{item}</span>
                  <input type="checkbox" defaultChecked className="h-4 w-4 accent-brand" />
                </label>
              ))}
            </div>
          </Card>

          <Card className="flex items-start gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-brand/15 text-brand">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[13.5px] font-bold">Privacy note</div>
              <p className="mt-1 text-[12px] leading-5 text-muted">
                Public links are shown only on profile and resume sections. Email remains account-only.
              </p>
            </div>
          </Card>
        </div>
      </form>
    </div>
  );
};

export default SettingsPage;