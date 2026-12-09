import React, { useMemo, useState } from 'react';
import {
  Award,
  Crown,
  Flame,
  Medal,
  Search,
  Target,
  TrendingUp,
  Trophy,
  Users,
} from 'lucide-react';

import { useApp } from '../context/AppContext';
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

type Scope = 'college' | 'company' | 'global';

const ROW_GRID = 'lg:grid-cols-[56px_minmax(0,1fr)_104px_130px_72px]';

const rows = [
  {
    rank: 1,
    name: 'Aarav Mehta',
    role: 'SDE Prep',
    score: 942,
    readiness: 94,
    streak: 31,
    company: 'Amazon',
    delta: '+3',
  },
  {
    rank: 2,
    name: 'Nisha Kapoor',
    role: 'Backend Track',
    score: 918,
    readiness: 91,
    streak: 24,
    company: 'Microsoft',
    delta: '+1',
  },
  {
    rank: 3,
    name: 'Rahul Verma',
    role: 'TCS Digital',
    score: 887,
    readiness: 88,
    streak: 19,
    company: 'TCS NQT',
    delta: '-1',
  },
  {
    rank: 4,
    name: 'Suraj R',
    role: 'SDE Prep',
    score: 742,
    readiness: 74,
    streak: 12,
    company: 'Amazon',
    delta: '+2',
    me: true,
  },
  {
    rank: 5,
    name: 'Kriti Sharma',
    role: 'Frontend Track',
    score: 731,
    readiness: 73,
    streak: 8,
    company: 'Infosys',
    delta: '+4',
  },
  {
    rank: 6,
    name: 'Dev Patel',
    role: 'Full-stack Track',
    score: 704,
    readiness: 70,
    streak: 15,
    company: 'Capgemini',
    delta: '0',
  },
];

const achievements = [
  {
    title: 'Graph Grinder',
    detail: 'Solved 10 graph problems',
    unlocked: true,
    icon: Target,
  },
  {
    title: 'Mock Warrior',
    detail: 'Completed 5 timed mocks',
    unlocked: true,
    icon: Trophy,
  },
  {
    title: '30-day Streak',
    detail: 'Keep practising daily',
    unlocked: false,
    icon: Flame,
  },
];

export const LeaderboardPage: React.FC = () => {
  const { user, navigate } = useApp();
  const [scope, setScope] = useState<Scope>('college');
  const [query, setQuery] = useState('');

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();

    return rows.filter((row) => {
      if (!q) return true;

      return (
        row.name.toLowerCase().includes(q) ||
        row.company.toLowerCase().includes(q) ||
        row.role.toLowerCase().includes(q)
      );
    });
  }, [query]);

  const currentUserName = user?.name || 'Suraj R';

  return (
    <div className="space-y-5">
      <PageHeader
        crumb="Career / Leaderboard"
        title={
          <>
            Compete where it matters: <span className="text-grad">readiness</span>
          </>
        }
        sub="Rank is calculated from solved problems, mock performance, consistency and company readiness, not just raw streaks."
        actions={
          <>
            <Button variant="secondary" onClick={() => navigate('analytics')}>
              View analytics
            </Button>
            <Button onClick={() => navigate('dsa')}>
              Improve rank
            </Button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Card glow>
          <Label>Your rank</Label>
          <div className="mono mt-2 text-4xl font-bold tracking-[-0.06em] text-grad">
            #4
          </div>
          <div className="mt-2 text-[12px] text-brand">+2 places this week</div>
        </Card>

        <Card>
          <Label>PrepVerse score</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em]">
            742
          </div>
          <div className="mt-2 text-[12px] text-muted">Target top 3: 888+</div>
        </Card>

        <Card>
          <Label>College percentile</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em]">
            86
          </div>
          <div className="mt-2 text-[12px] text-muted">Amazon track</div>
        </Card>

        <Card>
          <Label>Current streak</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em] text-amber">
            12
          </div>
          <div className="mt-2 text-[12px] text-muted">days active</div>
        </Card>
      </div>

      <div className="grid gap-3 2xl:grid-cols-[minmax(0,1fr)_340px]">
        <Card>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <div className="flex min-w-[220px] flex-1 items-center gap-2 rounded-2xl border border-border bg-surface-2 px-3 py-2.5">
              <Search className="h-4 w-4 shrink-0 text-muted" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search student, role or company..."
                className="w-full bg-transparent text-[13px] text-fg outline-none placeholder:text-muted"
              />
            </div>

            <div className="flex items-center gap-2 rounded-2xl border border-border bg-surface-2 px-2 py-2">
              {(['college', 'company', 'global'] as const).map((item) => (
                <button
                  key={item}
                  onClick={() => setScope(item)}
                  className={cn(
                    'rounded-xl px-3 py-1.5 text-[12px] font-bold capitalize transition-colors',
                    scope === item
                      ? 'bg-surface text-fg shadow-sm'
                      : 'text-muted hover:text-fg'
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border">
            <div
              className={cn(
                'grid gap-3 border-b border-border bg-surface-2 px-4 py-3 text-[11px] font-bold uppercase tracking-[0.09em] text-muted max-lg:hidden',
                ROW_GRID
              )}
            >
              <div>Rank</div>
              <div>Student</div>
              <div>Company</div>
              <div>Readiness</div>
              <div className="text-right">Score</div>
            </div>

            <div className="divide-y divide-border">
              {filteredRows.map((row) => (
                <div
                  key={row.name}
                  className={cn(
                    'grid gap-3 px-4 py-4 transition-colors lg:items-center',
                    ROW_GRID,
                    row.me ? 'bg-brand/10' : 'hover:bg-surface-2'
                  )}
                >
                  <div className="flex items-center gap-2">
                    {row.rank === 1 ? (
                      <Crown className="h-5 w-5 text-amber" />
                    ) : row.rank <= 3 ? (
                      <Medal className="h-5 w-5 text-brand-2" />
                    ) : (
                      <span className="mono text-[13px] font-bold text-muted">
                        #{row.rank}
                      </span>
                    )}
                  </div>

                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar name={row.me ? currentUserName : row.name} size={36} />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <div className="truncate text-[13.5px] font-black tracking-[-0.02em]">
                          {row.me ? currentUserName : row.name}
                        </div>
                        {row.me && <Badge tone="brand">You</Badge>}
                      </div>
                      <div className="mt-0.5 truncate text-[12px] text-muted">
                        {row.role} · {row.streak} day streak
                      </div>
                    </div>
                  </div>

                  <div>
                    <Badge tone={row.company === 'Amazon' ? 'brand' : 'violet'}>
                      {row.company}
                    </Badge>
                  </div>

                  <div>
                    <div className="mb-1 flex justify-between text-[11px] text-muted">
                      <span>Ready</span>
                      <span className="mono">{row.readiness}%</span>
                    </div>
                    <Progress value={row.readiness} />
                  </div>

                  <div className="text-right">
                    <div className="mono text-[14px] font-bold text-fg">
                      {row.score}
                    </div>
                    <div
                      className={cn(
                        'mono mt-0.5 text-[11px] font-bold',
                        row.delta.startsWith('+')
                          ? 'text-brand'
                          : row.delta.startsWith('-')
                            ? 'text-rose'
                            : 'text-muted'
                      )}
                    >
                      {row.delta}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-1 2xl:content-start">
          <Card glow>
            <div className="flex items-start gap-3">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand/15 text-brand">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <Label className="text-brand">Rank jump plan</Label>
                <div className="mt-2 text-lg font-black tracking-[-0.03em]">
                  Reach top 3 in 9 days
                </div>
                <p className="mt-2 text-[12.5px] leading-6 text-fg-2">
                  Solve 4 graph problems, complete one Amazon mock and fix DBMS
                  weak topics to cross 888 score.
                </p>
              </div>
            </div>
            <Button className="mt-4 w-full" onClick={() => navigate('study-plan')}>
              Add to plan
            </Button>
          </Card>

          <Card>
            <div className="mb-3 flex items-center justify-between">
              <div className="text-[15px] font-black tracking-[-0.02em]">
                Achievements
              </div>
              <Award className="h-5 w-5 text-amber" />
            </div>

            <div className="space-y-3">
              {achievements.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className={cn(
                      'flex items-start gap-3 rounded-2xl border p-3',
                      item.unlocked
                        ? 'border-brand/25 bg-brand/10'
                        : 'border-border bg-surface-2 opacity-70'
                    )}
                  >
                    <div
                      className={cn(
                        'grid h-9 w-9 shrink-0 place-items-center rounded-xl',
                        item.unlocked
                          ? 'bg-brand text-white'
                          : 'bg-surface-3 text-muted'
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13px] font-bold">{item.title}</div>
                      <p className="mt-0.5 text-[11.5px] text-muted">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="md:col-span-2 2xl:col-span-1">
            <div className="mb-3 flex items-center gap-2">
              <Users className="h-5 w-5 text-brand" />
              <div className="text-[15px] font-black tracking-[-0.02em]">
                Scope
              </div>
            </div>

            <p className="text-[12.5px] leading-6 text-fg-2">
              Current board: <span className="font-bold capitalize text-fg">{scope}</span>.
              Switch to company board before a drive to see the exact rank you
              need for interview shortlisting.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardPage;