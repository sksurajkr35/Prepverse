import React from 'react';
import { Flame, Play, CheckCircle, Brain, MessageSquare, ArrowRight } from 'lucide-react';

import { useApp } from '../context/AppContext';
import { mockProblems } from '../data/mockData';
import { Badge, Button, Card, Difficulty, Label, cn } from './ui';

const TASKS = [
  {
    key: 'quant',
    icon: Brain,
    title: '5 Aptitude Questions',
    sub: 'Quant & Profit/Loss Speed Sprint',
    route: 'aptitude',
    tone: 'brand',
  },
  {
    key: 'verbal',
    icon: CheckCircle,
    title: '5 Verbal Questions',
    sub: 'Vocabulary & Error Detection',
    route: 'aptitude',
    tone: 'violet',
  },
  {
    key: 'interview',
    icon: MessageSquare,
    title: '1 Interview Question',
    sub: 'C++ Stack vs Heap Memory',
    route: 'interview',
    tone: 'amber',
  },
] as const;

export const DailyChallengeCard: React.FC = () => {
  const { openProblemInArena, navigate } = useApp();

  const dailyProblem = mockProblems.find((p) => p.id === 'p10') || mockProblems[0];
  const rawDifficulty = String((dailyProblem as { difficulty?: string } | undefined)?.difficulty ?? 'Medium');
  const level: 'Easy' | 'Medium' | 'Hard' =
    rawDifficulty === 'Easy' ? 'Easy' : rawDifficulty === 'Hard' ? 'Hard' : 'Medium';

  return (
    <Card pad={false} className="overflow-hidden">
      <div className="flex flex-col justify-between gap-4 border-b border-border p-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <div className="grid h-9 w-9 place-items-center rounded-xl border border-amber/25 bg-amber/15 text-amber">
            <Flame className="h-5 w-5 fill-amber" />
          </div>
          <div>
            <Label className="text-amber">Daily Challenge · Day 12</Label>
            <h3 className="mt-1 text-base font-black tracking-[-0.02em]">
              {dailyProblem?.title ?? 'Daily Problem'}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Difficulty level={level} />
          {dailyProblem && (
            <Button size="sm" onClick={() => openProblemInArena(dailyProblem)}>
              <Play className="h-3.5 w-3.5 fill-current" />
              Start Challenge
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-3 p-5 md:grid-cols-3">
        {TASKS.map((task) => {
          const Icon = task.icon;

          return (
            <button
              key={task.key}
              type="button"
              onClick={() => navigate(task.route)}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface-2 p-3.5 text-left transition-colors hover:border-brand/40"
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    'grid h-9 w-9 place-items-center rounded-xl transition-transform group-hover:scale-110',
                    task.tone === 'violet'
                      ? 'bg-brand-2/15 text-brand-2'
                      : task.tone === 'amber'
                        ? 'bg-amber/15 text-amber'
                        : 'bg-brand/15 text-brand'
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[12.5px] font-bold">{task.title}</div>
                  <div className="mt-0.5 truncate text-[11px] text-muted">{task.sub}</div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-brand" />
            </button>
          );
        })}
      </div>
    </Card>
  );
};

export default DailyChallengeCard;