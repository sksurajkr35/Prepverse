import React from 'react';
import { Trophy, Target, TrendingUp, Sparkles, ShieldCheck } from 'lucide-react';

import { useApp } from '../context/AppContext';
import { Badge, Card, Label, cn } from './ui';

const Ring: React.FC<{ value: number }> = ({ value }) => {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <svg width="112" height="112" viewBox="0 0 112 112">
      <defs>
        <linearGradient id="pv-score-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#05C49E" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <circle cx="56" cy="56" r={radius} fill="none" stroke="var(--s2)" strokeWidth="8" />
      <circle
        cx="56"
        cy="56"
        r={radius}
        fill="none"
        stroke="url(#pv-score-ring)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform="rotate(-90 56 56)"
        className="transition-all duration-1000 ease-out"
      />
      <text
        x="56"
        y="55"
        textAnchor="middle"
        fill="var(--fg)"
        style={{ fontFamily: 'JetBrains Mono', fontSize: 22, fontWeight: 700 }}
      >
        {value}%
      </text>
      <text
        x="56"
        y="71"
        textAnchor="middle"
        fill="var(--mu)"
        style={{ fontFamily: 'Inter', fontSize: 8, fontWeight: 800, letterSpacing: '0.12em' }}
      >
        PLACEMENT
      </text>
    </svg>
  );
};

export const PrepVerseScoreCard: React.FC = () => {
  const { user, prepVerseScore } = useApp();
  const readiness = user?.placementReadiness ?? 74;

  const stats = [
    { icon: Target, label: 'Coding Rating', value: user?.codingRating ?? 1286, tone: 'brand' },
    { icon: Trophy, label: 'Problems Solved', value: user?.problemsSolved ?? 127, tone: 'amber' },
    { icon: ShieldCheck, label: 'Mock Tests', value: user?.mockTestsTaken ?? 18, tone: 'violet' },
  ] as const;

  return (
    <Card glow className="relative overflow-hidden">
      <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex-1 space-y-4 text-center md:text-left">
          <Badge tone="brand">
            <Sparkles className="mr-1 h-3 w-3" />
            AI Computed Readiness Index
          </Badge>

          <div>
            <h2 className="mono flex items-center justify-center gap-2 text-3xl font-bold tracking-[-0.05em] md:justify-start">
              <span className="text-grad">{prepVerseScore}</span>
              <span className="text-base font-medium text-muted">/ 1000</span>
            </h2>
            <p className="mt-1.5 text-[13px] font-medium text-fg-2">
              PrepVerse Benchmark Score · <span className="font-bold text-brand">Tier-1 Company Ready</span>
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div key={stat.label} className="rounded-2xl border border-border bg-surface-2 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
                    <Icon
                      className={cn(
                        'h-3.5 w-3.5',
                        stat.tone === 'amber' ? 'text-amber' : stat.tone === 'violet' ? 'text-brand-2' : 'text-brand'
                      )}
                    />
                    {stat.label}
                  </div>
                  <div className="mono mt-1.5 text-lg font-bold">{stat.value}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-center rounded-2xl border border-border bg-surface-2 p-5">
          <Ring value={readiness} />
          <div className="mt-3 flex items-center gap-1 text-[12px] font-semibold text-brand">
            <TrendingUp className="h-3.5 w-3.5" />
            +4.2% this week
          </div>
        </div>
      </div>
    </Card>
  );
};

export default PrepVerseScoreCard;