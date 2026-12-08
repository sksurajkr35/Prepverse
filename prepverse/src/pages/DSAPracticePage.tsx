import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Building2,
  Code2,
  Filter,
  Flame,
  GitBranch,
  Search,
  Target,
  Trophy,
} from 'lucide-react';

import { Problem } from '../types';
import { mockProblems } from '../data/mockData';
import { useApp } from '../context/AppContext';
import {
  Badge,
  Button,
  Card,
  Difficulty,
  Label,
  PageHeader,
  Progress,
  cn,
} from '../components/ui';

type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';

const fallbackProblems = [
  {
    title: 'Course Schedule II',
    difficulty: 'Medium' as DifficultyLevel,
    topic: 'Graphs',
    company: 'Amazon',
    acceptance: 42,
    status: 'In progress',
    points: 950,
  },
  {
    title: 'Edit Distance',
    difficulty: 'Hard' as DifficultyLevel,
    topic: 'Dynamic Programming',
    company: 'Microsoft',
    acceptance: 31,
    status: 'Not started',
    points: 1250,
  },
  {
    title: 'Valid Parentheses',
    difficulty: 'Easy' as DifficultyLevel,
    topic: 'Stack',
    company: 'TCS NQT',
    acceptance: 74,
    status: 'Solved',
    points: 300,
  },
  {
    title: 'Word Ladder',
    difficulty: 'Hard' as DifficultyLevel,
    topic: 'BFS',
    company: 'Amazon',
    acceptance: 38,
    status: 'Recommended',
    points: 1250,
  },
  {
    title: 'Two Sum II',
    difficulty: 'Medium' as DifficultyLevel,
    topic: 'Two Pointers',
    company: 'Infosys',
    acceptance: 58,
    status: 'Not started',
    points: 650,
  },
  {
    title: 'Rotting Oranges',
    difficulty: 'Medium' as DifficultyLevel,
    topic: 'BFS',
    company: 'Wipro',
    acceptance: 51,
    status: 'Not started',
    points: 850,
  },
];

const topics = [
  { name: 'Arrays & Hashing', solved: 34, total: 40, value: 85, icon: Code2 },
  { name: 'Linked List', solved: 18, total: 25, value: 72, icon: GitBranch },
  { name: 'Trees', solved: 17, total: 28, value: 61, icon: BookOpen },
  { name: 'Graphs', solved: 12, total: 25, value: 48, icon: BarChart3, weak: true },
  { name: 'Dynamic Programming', solved: 10, total: 24, value: 42, icon: Target, weak: true },
];

const roadmap = [
  {
    day: 'Today',
    title: 'BFS repair block',
    meta: 'Word Ladder + Rotting Oranges',
    tone: 'brand',
  },
  {
    day: 'Tomorrow',
    title: 'DP foundation',
    meta: 'Edit Distance pattern family',
    tone: 'violet',
  },
  {
    day: 'Saturday',
    title: 'Amazon mock',
    meta: '90 min timed coding section',
    tone: 'amber',
  },
];

const normalizeDifficulty = (value: unknown): DifficultyLevel => {
  if (value === 'Easy' || value === 'Medium' || value === 'Hard') return value;
  return 'Medium';
};

export const DSAPracticePage: React.FC = () => {
  const { navigate, openProblemInArena, solvedCount } = useApp();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'All' | DifficultyLevel>('All');

  const problems = useMemo(() => {
    return fallbackProblems.map((fallback, index) => {
      const realProblem = (mockProblems as any[])[index];

      return {
        ...fallback,
        title: realProblem?.title || realProblem?.name || fallback.title,
        difficulty: normalizeDifficulty(realProblem?.difficulty || fallback.difficulty),
        topic: realProblem?.topic || realProblem?.category || realProblem?.tags?.[0] || fallback.topic,
        company: realProblem?.company || realProblem?.companies?.[0] || fallback.company,
        acceptance: realProblem?.acceptanceRate || fallback.acceptance,
      };
    });
  }, []);

  const filteredProblems = problems.filter((problem) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      problem.title.toLowerCase().includes(q) ||
      problem.topic.toLowerCase().includes(q) ||
      problem.company.toLowerCase().includes(q);

    const matchesFilter = filter === 'All' || problem.difficulty === filter;

    return matchesQuery && matchesFilter;
  });

  const startProblem = (index: number) => {
    const realProblem = (mockProblems as Problem[])[index];

    if (realProblem) {
      openProblemInArena(realProblem);
      return;
    }

    navigate('compiler');
  };

  return (
    <div className="space-y-5">
      <PageHeader
        crumb="Practice / DSA"
        title={
          <>
            DSA practice that <span className="text-grad">moves your readiness</span>
          </>
        }
        sub="Problems are grouped by placement impact, not random difficulty. Fix weak topics first, then move into timed mocks."
        actions={
          <>
            <Button variant="secondary" onClick={() => navigate('analytics')}>
              View analytics
            </Button>
            <Button onClick={() => navigate('compiler')}>
              Open arena
              <ArrowRight className="h-4 w-4" />
            </Button>
          </>
        }
      />

      <div className="grid gap-3 md:grid-cols-4">
        <Card>
          <Label>Solved</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em]">{solvedCount || 127}</div>
          <div className="mt-2 text-[12px] font-medium text-muted">+9 this week</div>
        </Card>

        <Card>
          <Label>DSA score</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em] text-grad">82%</div>
          <div className="mt-2 text-[12px] font-medium text-muted">Strong for campus OA</div>
        </Card>

        <Card>
          <Label>Weakest topic</Label>
          <div className="mt-2 text-lg font-black tracking-[-0.03em] text-rose">Dynamic Programming</div>
          <div className="mt-2 text-[12px] font-medium text-muted">42% mastery</div>
        </Card>

        <Card glow>
          <Label className="text-brand">Today target</Label>
          <div className="mt-2 text-lg font-black tracking-[-0.03em]">2 graph problems</div>
          <div className="mt-2 text-[12px] font-medium text-muted">Estimated gain: +6 readiness</div>
        </Card>
      </div>

      <div className="grid gap-3 xl:grid-cols-[1fr_340px]">
        <Card>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[15px] font-black tracking-[-0.02em]">Topic mastery</div>
              <p className="mt-1 text-[12.5px] text-fg-2">Progress bars show solved coverage weighted by company frequency.</p>
            </div>
            <Badge tone="brand">Amazon track</Badge>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {topics.map((topic) => {
              const Icon = topic.icon;

              return (
                <div
                  key={topic.name}
                  className="rounded-2xl border border-border bg-surface-2 p-4 transition-colors hover:border-border-2"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        'grid h-10 w-10 place-items-center rounded-2xl',
                        topic.weak ? 'bg-rose/15 text-rose' : 'bg-brand/15 text-brand'
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[13.5px] font-bold">{topic.name}</div>
                      <div className="mt-0.5 text-[12px] text-muted">
                        {topic.solved}/{topic.total} solved
                      </div>
                    </div>
                    <div className={cn('mono text-[13px] font-bold', topic.weak ? 'text-rose' : 'text-brand')}>
                      {topic.value}%
                    </div>
                  </div>

                  <Progress value={topic.value} weak={topic.weak} className="mt-4" />
                </div>
              );
            })}
          </div>
        </Card>

        <div className="space-y-3">
          <Card>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <div className="text-[15px] font-black tracking-[-0.02em]">Focus roadmap</div>
                <p className="mt-1 text-[12px] text-muted">Next 3 steps</p>
              </div>
              <Flame className="h-5 w-5 text-amber" />
            </div>

            <div className="space-y-3">
              {roadmap.map((item) => (
                <div key={item.day} className="rounded-2xl border border-border bg-surface-2 p-3">
                  <div className="flex items-center gap-2">
                    <Badge tone={item.tone as 'brand' | 'violet' | 'amber'}>{item.day}</Badge>
                    <span className="text-[13px] font-bold">{item.title}</span>
                  </div>
                  <p className="mt-2 text-[12px] text-muted">{item.meta}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card glow>
            <div className="flex items-start gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/15 text-brand">
                <Trophy className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[15px] font-black tracking-[-0.02em]">Rank repair plan</div>
                <p className="mt-1 text-[12.5px] leading-5 text-fg-2">
                  Finish 4 medium graph problems to move into the top 10 of your college leaderboard.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Card>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <div className="flex min-w-[220px] flex-1 items-center gap-2 rounded-2xl border border-border bg-surface-2 px-3 py-2.5">
            <Search className="h-4 w-4 text-muted" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search problems, topics, companies..."
              className="w-full bg-transparent text-[13px] text-fg outline-none placeholder:text-muted"
            />
          </div>

          <div className="flex items-center gap-2 rounded-2xl border border-border bg-surface-2 px-2 py-2">
            <Filter className="h-4 w-4 text-muted" />
            {(['All', 'Easy', 'Medium', 'Hard'] as const).map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={cn(
                  'rounded-xl px-3 py-1.5 text-[12px] font-bold transition-colors',
                  filter === item ? 'bg-surface text-fg shadow-sm' : 'text-muted hover:text-fg'
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border">
          <div className="grid grid-cols-[1fr_110px_130px_110px_90px] gap-3 border-b border-border bg-surface-2 px-4 py-3 text-[11px] font-bold uppercase tracking-[0.09em] text-muted max-lg:hidden">
            <div>Problem</div>
            <div>Difficulty</div>
            <div>Company</div>
            <div>Acceptance</div>
            <div className="text-right">Action</div>
          </div>

          <div className="divide-y divide-border">
            {filteredProblems.map((problem, index) => (
              <div
                key={problem.title}
                className="grid gap-3 px-4 py-4 transition-colors hover:bg-surface-2 lg:grid-cols-[1fr_110px_130px_110px_90px] lg:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => startProblem(index)}
                      className="truncate text-left text-[14px] font-black tracking-[-0.02em] transition-colors hover:text-brand"
                    >
                      {problem.title}
                    </button>
                    {problem.status === 'Recommended' && <Badge tone="brand">Recommended</Badge>}
                    {problem.status === 'Solved' && <Badge tone="brand">Solved</Badge>}
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-[12px] text-muted">
                    <Code2 className="h-3.5 w-3.5" />
                    {problem.topic}
                    <span>·</span>
                    <span className="mono">{problem.points} pts</span>
                  </div>
                </div>

                <div>
                  <Difficulty level={problem.difficulty} />
                </div>

                <div className="flex items-center gap-2 text-[12.5px] font-semibold text-fg-2">
                  <Building2 className="h-3.5 w-3.5 text-muted" />
                  {problem.company}
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-[11px] text-muted">
                    <span>Accepted</span>
                    <span className="mono">{problem.acceptance}%</span>
                  </div>
                  <Progress value={problem.acceptance} />
                </div>

                <div className="flex justify-end">
                  <Button size="sm" variant="secondary" onClick={() => startProblem(index)}>
                    Solve
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default DSAPracticePage;