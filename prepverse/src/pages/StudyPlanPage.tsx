import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Brain,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Code2,
  Flame,
  Play,
  Target,
  Trophy,
} from 'lucide-react';

import { useApp } from '../context/AppContext';
import {
  Badge,
  Button,
  Card,
  Label,
  PageHeader,
  Progress,
  cn,
} from '../components/ui';

type PlanTask = {
  id: string;
  day: string;
  date: string;
  time: string;
  title: string;
  detail: string;
  kind: 'DSA' | 'Mock' | 'Core CS' | 'Interview' | 'Aptitude';
  route: string;
  minutes: number;
  priority: 'High' | 'Medium' | 'Low';
};

const PLAN: PlanTask[] = [
  {
    id: 't1',
    day: 'Wed',
    date: '09 Dec',
    time: '07:00 PM',
    title: 'Graphs BFS repair',
    detail: 'Word Ladder + Rotting Oranges. Focus on state modelling.',
    kind: 'DSA',
    route: 'dsa',
    minutes: 55,
    priority: 'High',
  },
  {
    id: 't2',
    day: 'Thu',
    date: '10 Dec',
    time: '08:00 PM',
    title: 'DP pattern drill',
    detail: 'Edit Distance, Coin Change and memoisation conversion.',
    kind: 'DSA',
    route: 'dsa',
    minutes: 60,
    priority: 'High',
  },
  {
    id: 't3',
    day: 'Fri',
    date: '11 Dec',
    time: '06:30 PM',
    title: 'DBMS viva revision',
    detail: 'Normalization, indexing, ACID and transaction isolation.',
    kind: 'Core CS',
    route: 'core-cs',
    minutes: 35,
    priority: 'Medium',
  },
  {
    id: 't4',
    day: 'Sat',
    date: '12 Dec',
    time: '10:00 AM',
    title: 'Amazon SDE mock',
    detail: '90-minute timed coding mock with post-test review.',
    kind: 'Mock',
    route: 'mock-tests',
    minutes: 105,
    priority: 'High',
  },
  {
    id: 't5',
    day: 'Sun',
    date: '13 Dec',
    time: '05:00 PM',
    title: 'STAR answer recording',
    detail: 'Record Tell me about yourself, failure story and project architecture.',
    kind: 'Interview',
    route: 'interview',
    minutes: 40,
    priority: 'Medium',
  },
  {
    id: 't6',
    day: 'Mon',
    date: '14 Dec',
    time: '07:30 PM',
    title: 'DI speed set',
    detail: 'Data interpretation set: 20 questions, 25 minutes.',
    kind: 'Aptitude',
    route: 'aptitude',
    minutes: 30,
    priority: 'Low',
  },
];

const kindTone = (
  kind: PlanTask['kind']
): 'brand' | 'violet' | 'amber' | 'rose' | 'neutral' => {
  if (kind === 'DSA') return 'brand';
  if (kind === 'Mock') return 'amber';
  if (kind === 'Core CS') return 'violet';
  if (kind === 'Interview') return 'rose';
  return 'neutral';
};

const kindIcon = (kind: PlanTask['kind']) => {
  if (kind === 'DSA') return Code2;
  if (kind === 'Mock') return Trophy;
  if (kind === 'Core CS') return BookOpen;
  if (kind === 'Interview') return Brain;
  return Target;
};

export const StudyPlanPage: React.FC = () => {
  const { navigate } = useApp();
  const [done, setDone] = useState<Set<string>>(() => new Set(['t1']));

  const totalMinutes = useMemo(
    () => PLAN.reduce((sum, task) => sum + task.minutes, 0),
    []
  );

  const completedMinutes = useMemo(
    () =>
      PLAN.filter((task) => done.has(task.id)).reduce(
        (sum, task) => sum + task.minutes,
        0
      ),
    [done]
  );

  const completion = Math.round((completedMinutes / totalMinutes) * 100);

  const toggleTask = (id: string) => {
    setDone((current) => {
      const next = new Set(current);

      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }

      return next;
    });
  };

  return (
    <div className="space-y-5">
      <PageHeader
        crumb="Learn / Study Plan"
        title={
          <>
            Your 7-day plan to hit <span className="text-grad">85% readiness</span>
          </>
        }
        sub="Built around Amazon drive priority: Graphs, DP, DBMS revision, one timed mock and interview recording."
        actions={
          <>
            <Button variant="secondary" onClick={() => navigate('ai-mentor')}>
              Ask mentor
            </Button>
            <Button onClick={() => navigate('dsa')}>
              <Play className="h-4 w-4 fill-current" />
              Start today
            </Button>
          </>
        }
      />

      <div className="grid gap-3 md:grid-cols-4">
        <Card>
          <Label>Weekly completion</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em] text-grad">
            {completion}%
          </div>
          <Progress value={completion} className="mt-3" />
        </Card>

        <Card>
          <Label>Study load</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em]">
            {Math.round(totalMinutes / 60)}h
          </div>
          <div className="mt-2 text-[12px] text-muted">
            {totalMinutes} minutes planned
          </div>
        </Card>

        <Card>
          <Label>High impact tasks</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em]">
            3
          </div>
          <div className="mt-2 text-[12px] text-amber">
            Graphs, DP, Amazon mock
          </div>
        </Card>

        <Card glow>
          <Label className="text-brand">Predicted gain</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em] text-grad">
            +9%
          </div>
          <div className="mt-2 text-[12px] text-muted">
            If all high-priority tasks finish
          </div>
        </Card>
      </div>

      <div className="grid gap-3 xl:grid-cols-[1fr_340px]">
        <Card>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[15px] font-black tracking-[-0.02em]">
                This week&apos;s schedule
              </div>
              <p className="mt-1 text-[12.5px] text-fg-2">
                Tick a session only after review, not just after solving.
              </p>
            </div>
            <Badge tone="brand">6 sessions</Badge>
          </div>

          <div className="space-y-3">
            {PLAN.map((task) => {
              const Icon = kindIcon(task.kind);
              const checked = done.has(task.id);

              return (
                <div
                  key={task.id}
                  className={cn(
                    'rounded-2xl border p-4 transition-colors',
                    checked
                      ? 'border-brand/30 bg-brand/10'
                      : 'border-border bg-surface-2 hover:border-border-2'
                  )}
                >
                  <div className="grid gap-3 md:grid-cols-[120px_1fr_auto] md:items-center">
                    <div>
                      <div className="text-[13px] font-black tracking-[-0.02em]">
                        {task.day}
                      </div>
                      <div className="mt-0.5 text-[12px] text-muted">
                        {task.date} · {task.time}
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div
                        className={cn(
                          'grid h-10 w-10 shrink-0 place-items-center rounded-2xl',
                          checked
                            ? 'bg-brand text-white'
                            : 'bg-surface-3 text-fg-2'
                        )}
                      >
                        {checked ? (
                          <CheckCircle2 className="h-5 w-5" />
                        ) : (
                          <Icon className="h-5 w-5" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <div className="text-[14px] font-black tracking-[-0.02em]">
                            {task.title}
                          </div>
                          <Badge tone={kindTone(task.kind)}>{task.kind}</Badge>
                          <Badge
                            tone={
                              task.priority === 'High'
                                ? 'rose'
                                : task.priority === 'Medium'
                                  ? 'amber'
                                  : 'neutral'
                            }
                          >
                            {task.priority}
                          </Badge>
                        </div>
                        <p className="mt-1 text-[12.5px] leading-5 text-muted">
                          {task.detail}
                        </p>
                        <div className="mt-2 flex items-center gap-1.5 text-[11.5px] font-semibold text-fg-2">
                          <Clock3 className="h-3.5 w-3.5 text-muted" />
                          {task.minutes} minutes
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 md:justify-end">
                      <Button
                        size="sm"
                        variant={checked ? 'secondary' : 'ghost'}
                        onClick={() => toggleTask(task.id)}
                      >
                        {checked ? 'Done' : 'Mark done'}
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => navigate(task.route)}
                      >
                        Open
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <div className="space-y-3">
          <Card glow>
            <Label className="text-brand">Today&apos;s priority</Label>
            <div className="mt-2 text-xl font-black tracking-[-0.035em]">
              Graphs BFS repair
            </div>
            <p className="mt-2 text-[13px] leading-6 text-fg-2">
              This is the fastest readiness gain. Don&apos;t watch a full graph
              playlist. Solve 2 problems and review failed cases.
            </p>
            <Button className="mt-4 w-full" onClick={() => navigate('dsa')}>
              Start DSA block
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Card>

          <Card>
            <div className="mb-3 flex items-center justify-between">
              <div className="text-[15px] font-black tracking-[-0.02em]">
                Readiness path
              </div>
              <Target className="h-5 w-5 text-brand" />
            </div>

            <div className="space-y-4">
              {[
                { label: 'Current', value: 74 },
                { label: 'After graph repair', value: 80 },
                { label: 'After mock review', value: 85 },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-1.5 flex justify-between text-[12.5px] font-medium">
                    <span>{item.label}</span>
                    <span className="mono text-muted">{item.value}%</span>
                  </div>
                  <Progress value={item.value} />
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="mb-3 flex items-center gap-2">
              <Flame className="h-5 w-5 text-amber" />
              <div className="text-[15px] font-black tracking-[-0.02em]">
                Anti-burnout rule
              </div>
            </div>
            <p className="text-[12.5px] leading-6 text-fg-2">
              Max 2 heavy tasks per day. A mock test already counts as heavy,
              so don&apos;t add DP on Saturday.
            </p>
          </Card>

          <Card className="flex items-start gap-3">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-2/15 text-brand-2">
              <CalendarDays className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[13.5px] font-bold">Drive countdown</div>
              <p className="mt-1 text-[12px] leading-5 text-muted">
                Amazon on-campus drive in 47 days. This plan focuses only on
                what can move the score.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudyPlanPage;