import React from 'react';
import {
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Star,
  Trophy,
} from 'lucide-react';

import { useApp } from '../context/AppContext';
import { mockBadges } from '../data/mockData';
import {
  Avatar,
  Badge,
  Button,
  Card,
  Label,
  PageHeader,
  Progress,
  cn,
} from '../components/ui';

function safeUrl(url?: string): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  return trimmed.startsWith('https://') || trimmed.startsWith('http://')
    ? trimmed
    : undefined;
}

export const ProfilePage: React.FC = () => {
  const { user, solvedCount, navigate, prepVerseScore } = useApp();

  const github = safeUrl(user?.githubUrl);
  const leetcode = safeUrl(user?.leetcodeUrl);
  const linkedin = safeUrl(user?.linkedinUrl);

  const score = prepVerseScore || user?.prepVerseScore || 742;
  const readiness = user?.placementReadiness ?? 74;

  return (
    <div className="space-y-5">
      <PageHeader
        crumb="Account / Profile"
        title={
          <>
            Your <span className="text-grad">placement profile</span>
          </>
        }
        sub="One profile for score, readiness, solved problems, badges and public coding links."
        actions={
          <>
            <Button variant="secondary" onClick={() => navigate('settings')}>
              Edit profile
            </Button>
            <Button onClick={() => navigate('resume')}>
              Resume builder
            </Button>
          </>
        }
      />

      <Card glow className="overflow-hidden">
        <div className="flex flex-col gap-6 md:flex-row md:items-start">
          <Avatar
            name={user?.name || 'Suraj R'}
            src={user?.avatarUrl}
            size={96}
            className="rounded-3xl ring-2 ring-brand/35"
          />

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-3xl font-black tracking-[-0.05em]">
                {user?.name || 'Suraj R'}
              </h1>
              <Badge tone="brand">Level {user?.level || 14}</Badge>
              <Badge tone={user?.role === 'admin' ? 'rose' : 'violet'}>
                {user?.role || 'student'}
              </Badge>
            </div>

            <div className="mt-3 grid gap-2 text-[13px] text-fg-2 sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-brand" />
                <span>
                  {user?.college || 'College'} · {user?.branch || 'Computer Science'}
                  {user?.graduationYear ? ` (${user.graduationYear})` : ''}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-brand-2" />
                <span>
                  Target role:{' '}
                  <strong className="text-fg">{user?.targetRole || 'SDE Intern'}</strong>
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-muted transition-colors hover:text-fg"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}

              {leetcode && (
                <a
                  href={leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-muted transition-colors hover:text-amber"
                >
                  <Code2 className="h-4 w-4" />
                  LeetCode
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}

              {linkedin && (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-muted transition-colors hover:text-brand"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}

              {!github && !leetcode && !linkedin && (
                <span className="text-[12.5px] font-medium text-muted">
                  Add GitHub, LeetCode and LinkedIn links in Settings.
                </span>
              )}
            </div>
          </div>

          <div className="w-full rounded-2xl border border-border bg-surface-2 p-4 md:w-64">
            <Label>Placement readiness</Label>
            <div className="mono mt-2 text-4xl font-bold tracking-[-0.06em] text-grad">
              {readiness}%
            </div>
            <Progress value={readiness} className="mt-3" />
            <div className="mt-2 flex justify-between text-[11.5px] text-muted">
              <span>Current</span>
              <span>Target 85%</span>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-3 md:grid-cols-4">
        <Card>
          <Label>PrepVerse score</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em] text-grad">
            {score}
          </div>
          <div className="mt-2 text-[12px] text-muted">out of 1000</div>
        </Card>

        <Card>
          <Label>Coding rating</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em]">
            {user?.codingRating ?? 1180}
          </div>
          <div className="mt-2 text-[12px] text-brand">+42 this week</div>
        </Card>

        <Card>
          <Label>Problems solved</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em]">
            {solvedCount || user?.problemsSolved || 127}
          </div>
          <div className="mt-2 text-[12px] text-muted">across DSA tracks</div>
        </Card>

        <Card>
          <Label>Current streak</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em] text-amber">
            {user?.streakDays ?? 12}
          </div>
          <div className="mt-2 text-[12px] text-muted">days active</div>
        </Card>
      </div>

      <div className="grid gap-3 xl:grid-cols-[1fr_340px]">
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="text-[15px] font-black tracking-[-0.02em]">
                Skill profile
              </div>
              <p className="mt-1 text-[12.5px] text-fg-2">
                Your readiness split by hiring stage.
              </p>
            </div>
            <Star className="h-5 w-5 text-amber" />
          </div>

          <div className="space-y-4">
            {[
              { label: 'DSA', value: 82 },
              { label: 'Aptitude', value: 71 },
              { label: 'Core CS', value: 64 },
              { label: 'Interview', value: 69 },
              { label: 'Resume', value: 78 },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-1.5 flex justify-between text-[12.5px] font-medium">
                  <span>{item.label}</span>
                  <span className={cn('mono', item.value < 65 ? 'text-amber' : 'text-muted')}>
                    {item.value}%
                  </span>
                </div>
                <Progress value={item.value} weak={item.value < 65} />
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-3">
          <Card glow>
            <Label className="text-brand">Next milestone</Label>
            <div className="mt-2 text-lg font-black tracking-[-0.03em]">
              85% Amazon readiness
            </div>
            <p className="mt-2 text-[12.5px] leading-6 text-fg-2">
              Finish two graph sessions, one DP block and one timed Amazon mock to reach the target.
            </p>
            <Button className="mt-4 w-full" onClick={() => navigate('study-plan')}>
              Open study plan
            </Button>
          </Card>

          <Card>
            <div className="mb-3 flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber" />
              <div className="text-[15px] font-black tracking-[-0.02em]">
                Rank snapshot
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-2xl border border-border bg-surface-2 p-3">
                <div className="mono text-lg font-bold text-brand">#4</div>
                <div className="mt-1 text-[11px] text-muted">College</div>
              </div>
              <div className="rounded-2xl border border-border bg-surface-2 p-3">
                <div className="mono text-lg font-bold text-fg">86</div>
                <div className="mt-1 text-[11px] text-muted">Percentile</div>
              </div>
              <div className="rounded-2xl border border-border bg-surface-2 p-3">
                <div className="mono text-lg font-bold text-amber">+2</div>
                <div className="mt-1 text-[11px] text-muted">Ranks</div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Card>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <div className="text-[15px] font-black tracking-[-0.02em]">
              Placement badges
            </div>
            <p className="mt-1 text-[12.5px] text-fg-2">
              Unlocked from streaks, problem solving, mocks and rating milestones.
            </p>
          </div>
          <Award className="h-5 w-5 text-brand" />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {mockBadges.map((badge) => (
            <div
              key={badge.id}
              className={cn(
                'rounded-2xl border p-4 text-center transition-colors',
                badge.unlocked
                  ? 'border-brand/25 bg-brand/10'
                  : 'border-border bg-surface-2 opacity-55'
              )}
            >
              <div className="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-amber/15 text-2xl">
                🏆
              </div>
              <div className="mt-3 text-[12.5px] font-bold leading-tight">
                {badge.title}
              </div>
              <p className="mt-1 line-clamp-2 text-[11px] leading-4 text-muted">
                {badge.description}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default ProfilePage;