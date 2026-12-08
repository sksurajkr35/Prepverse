import React from 'react';
import {
  Play,
  Target,
  TrendingUp,
  CalendarDays,
  Zap,
  ArrowRight,
  Trophy,
  Code2,
  BookOpen,
  Brain,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Heatmap } from '../components/Heatmap';
import {
  Badge,
  Button,
  Card,
  Difficulty,
  Label,
  PageHeader,
  Progress,
  Stat,
} from '../components/ui';

const topics = [
  { name: 'Arrays & Hashing', value: 85 },
  { name: 'Linked List', value: 72 },
  { name: 'Trees', value: 61 },
  { name: 'Graphs', value: 48, weak: true },
  { name: 'Dynamic Programming', value: 42, weak: true },
];

const continueList = [
  { title: 'Course Schedule II', meta: 'Graphs · Amazon', level: 'Medium' as const, progress: '3/9 cases' },
  { title: 'Edit Distance', meta: 'DP · Microsoft', level: 'Hard' as const, progress: '0/12 cases' },
  { title: 'Valid Parentheses', meta: 'Stack · TCS NQT', level: 'Easy' as const, progress: '● Solved' },
];

const Ring: React.FC<{ value: number }> = ({ value }) => {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <svg width="148" height="148" viewBox="0 0 148 148" className="drop-shadow-sm">
      <defs>
        <linearGradient id="readiness-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#05C49E" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <circle cx="74" cy="74" r={radius} fill="none" stroke="var(--s2)" strokeWidth="12" />
      <circle
        cx="74"
        cy="74"
        r={radius}
        fill="none"
        stroke="url(#readiness-ring)"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform="rotate(-90 74 74)"
      />
      <text
        x="74"
        y="72"
        textAnchor="middle"
        fill="var(--fg)"
        style={{ fontFamily: 'JetBrains Mono', fontSize: 30, fontWeight: 700 }}
      >
        {value}%
      </text>
      <text
        x="74"
        y="92"
        textAnchor="middle"
        fill="var(--mu)"
        style={{ fontFamily: 'Inter', fontSize: 9.5, fontWeight: 800, letterSpacing: '0.14em' }}
      >
        READY
      </text>
    </svg>
  );
};

export const DashboardPage: React.FC = () => {
  const { user, navigate } = useApp();
  const userAny = user as any;

  const name = userAny?.name?.split(' ')?.[0] || 'Suraj';
  const readiness = userAny?.placementReadiness ?? 74;

  return (
    <div className="space-y-5">
      <PageHeader
        crumb="Overview / Dashboard"
        title={
          <>
            Good evening, <span className="text-grad">{name}</span>
          </>
        }
        sub="Graphs and DP are pulling your readiness down 9 points. Two focused sessions this week close the gap."
        actions={
          <>
            <Button variant="secondary" onClick={() => navigate('study-plan')}>
              View plan
            </Button>
            <Button onClick={() => navigate('dsa')}>
              <Play className="h-3.5 w-3.5 fill-current" />
              Resume practice
            </Button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label="Readiness"
          value={
            <>
              {readiness}
              <span className="ml-1 text-sm font-medium text-muted">%</span>
            </>
          }
          delta={4.2}
          deltaSuffix=" wk"
          spark={[54, 58, 57, 63, 65, 71, 74]}
        />

        <Stat
          label="Problems solved"
          value="127"
          delta={9}
          deltaSuffix=" wk"
          spark={[88, 92, 97, 98, 111, 118, 127]}
        />

        <Stat
          label="Accuracy"
          value={
            <>
              68
              <span className="ml-1 text-sm font-medium text-muted">%</span>
            </>
          }
          delta={-3.1}
          deltaSuffix=" wk"
          spark={[79, 77, 78, 73, 74, 70, 68]}
          sparkColor="var(--ro)"
        />

        <Stat
          label="Mock rank"
          value="#14"
          delta={2}
          deltaSuffix=" places"
          spark={[28, 25, 24, 20, 18, 16, 14]}
        />
      </div>

      <div className="grid gap-3 xl:grid-cols-[1fr_320px]">
        <Card>
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-[15px] font-extrabold tracking-[-0.02em]">Practice activity</div>
              <p className="mt-1 text-[12.5px] text-fg-2">Last 26 weeks · 184 active days · longest streak 21</p>
            </div>
            <Badge>26w</Badge>
          </div>

          <Heatmap />

          <div className="mt-6 border-t border-border pt-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-[15px] font-extrabold tracking-[-0.02em]">Topic mastery</div>
                <p className="mt-1 text-[12.5px] text-fg-2">Focus order is calculated from target company patterns.</p>
              </div>
              <Button size="sm" variant="ghost" onClick={() => navigate('analytics')}>
                Details <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>

            <div className="space-y-3.5">
              {topics.map((topic) => (
                <div key={topic.name}>
                  <div className="mb-1.5 flex items-center justify-between text-[12.5px] font-medium">
                    <span>{topic.name}</span>
                    <span className={topic.weak ? 'mono text-rose' : 'mono text-muted'}>{topic.value}%</span>
                  </div>
                  <Progress value={topic.value} weak={topic.weak} />
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div className="space-y-3">
          <Card>
            <div className="text-[15px] font-extrabold tracking-[-0.02em]">Placement readiness</div>
            <div className="grid place-items-center py-3">
              <Ring value={readiness} />
            </div>

            <div className="divide-y divide-border border-t border-border">
              <div className="flex items-center justify-between py-3 text-[12.5px]">
                <span className="text-muted">DSA</span>
                <span className="mono font-semibold text-brand">82%</span>
              </div>
              <div className="flex items-center justify-between py-3 text-[12.5px]">
                <span className="text-muted">Aptitude</span>
                <span className="mono font-semibold text-fg-2">71%</span>
              </div>
              <div className="flex items-center justify-between py-3 text-[12.5px]">
                <span className="text-muted">Core CS</span>
                <span className="mono font-semibold text-amber">64%</span>
              </div>
            </div>
          </Card>

          <Card glow>
            <Label className="text-brand">Today&apos;s challenge</Label>
            <div className="mt-2 text-[15px] font-extrabold tracking-[-0.02em]">Word Ladder</div>
            <p className="mt-1 text-[12.5px] text-fg-2">BFS on implicit graph · 1,250 pts · 38% solve rate</p>

            <div className="mt-4 flex items-center gap-2">
              <Difficulty level="Hard" />
              <Badge tone="violet">Amazon</Badge>
              <Button size="sm" className="ml-auto" onClick={() => navigate('dsa')}>
                Solve
              </Button>
            </div>
          </Card>

          <Card>
            <div className="mb-3 flex items-center justify-between">
              <div className="text-[15px] font-extrabold tracking-[-0.02em]">This week</div>
              <Badge tone="brand">2 sessions</Badge>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand">
                  <Code2 className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[13px] font-bold">Graphs repair block</div>
                  <div className="text-[12px] text-muted">3 BFS problems · 45 min</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand-2/15 text-brand-2">
                  <Brain className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[13px] font-bold">DP pattern drill</div>
                  <div className="text-[12px] text-muted">Edit distance family · 60 min</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Card>
        <div className="mb-2 flex items-center justify-between gap-3">
          <div>
            <div className="text-[15px] font-extrabold tracking-[-0.02em]">Continue where you left off</div>
            <p className="mt-1 text-[12.5px] text-fg-2">Your recent problems, sorted by placement impact.</p>
          </div>
          <Button size="sm" variant="secondary" onClick={() => navigate('dsa')}>
            View all
          </Button>
        </div>

        <div className="divide-y divide-border">
          {continueList.map((item) => (
            <button
              key={item.title}
              onClick={() => navigate('dsa')}
              className="flex w-full items-center gap-3 py-3 text-left transition-colors hover:text-brand"
            >
              <Difficulty level={item.level} />
              <span className="flex-1 text-[13.5px] font-bold">{item.title}</span>
              <span className="hidden text-[12px] font-medium text-muted sm:block">{item.meta}</span>
              <span className={`mono text-[12px] font-semibold ${item.progress.includes('Solved') ? 'text-brand' : 'text-muted'}`}>
                {item.progress}
              </span>
            </button>
          ))}
        </div>
      </Card>

      <div className="grid gap-3 md:grid-cols-3">
        <Card className="flex items-center gap-4">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/15 text-brand">
            <Target className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[13.5px] font-bold">Target score</div>
            <div className="text-[12px] text-muted">Reach 85% before Amazon drive</div>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-2/15 text-brand-2">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[13.5px] font-bold">Fastest improvement</div>
            <div className="text-[12px] text-muted">Graphs gives +6 readiness points</div>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-amber/15 text-amber">
            <CalendarDays className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[13.5px] font-bold">Next mock</div>
            <div className="text-[12px] text-muted">Saturday · Amazon SDE pattern</div>
          </div>
        </Card>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="grid gap-0 md:grid-cols-[1fr_260px]">
          <div className="p-5">
            <div className="flex items-center gap-2">
              <Badge tone="brand">AI Mentor</Badge>
              <span className="text-[12px] font-semibold text-muted">Generated from your last 14 submissions</span>
            </div>
            <h2 className="mt-3 text-xl font-extrabold tracking-[-0.035em]">Your next best move is not more theory.</h2>
            <p className="mt-2 max-w-2xl text-[13.5px] leading-6 text-fg-2">
              Solve 2 graph problems with BFS state modelling, then attempt one timed mock. Your accuracy drops after 35 minutes,
              so keep the first block short and review wrong cases immediately.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button size="sm" onClick={() => navigate('ai-mentor')}>
                Open mentor
              </Button>
              <Button size="sm" variant="secondary" onClick={() => navigate('study-plan')}>
                Add to plan
              </Button>
            </div>
          </div>

          <div className="border-t border-border bg-surface-2 p-5 md:border-l md:border-t-0">
            <div className="flex items-center gap-2 text-[12px] font-bold text-fg">
              <Zap className="h-4 w-4 text-brand" />
              Predicted gain
            </div>
            <div className="mono mt-3 text-4xl font-bold tracking-[-0.05em] text-grad">+9%</div>
            <p className="mt-2 text-[12px] leading-5 text-muted">If you complete both focused sessions before Sunday.</p>
            <div className="mt-4 flex items-center gap-2 text-[12px] font-medium text-amber">
              <Trophy className="h-4 w-4" />
              Rank target: Top 10
            </div>
          </div>
        </div>
      </Card>

      <div className="hidden items-center gap-2 text-[12px] text-muted print:flex">
        <BookOpen className="h-4 w-4" />
        PrepVerse placement dashboard snapshot
      </div>
    </div>
  );
};

export default DashboardPage;