import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Building2,
  CalendarClock,
  CheckCircle2,
  Clock3,
  Code2,
  FileCheck2,
  Flame,
  GraduationCap,
  Lock,
  Play,
  Trophy,
  Users,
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

const mockTests = [
  {
    id: 'amazon-sde',
    title: 'Amazon SDE Intern Mock',
    company: 'Amazon',
    duration: '90 min',
    questions: '2 coding + 15 MCQ',
    difficulty: 'Hard',
    status: 'recommended',
    score: 74,
    percentile: 86,
    sections: [
      ['DSA', 82],
      ['Aptitude', 71],
      ['Core CS', 64],
    ],
  },
  {
    id: 'tcs-nqt',
    title: 'TCS NQT National Qualifier',
    company: 'TCS NQT',
    duration: '120 min',
    questions: '92 questions',
    difficulty: 'Medium',
    status: 'live',
    score: 68,
    percentile: 79,
    sections: [
      ['Numerical', 75],
      ['Reasoning', 69],
      ['Verbal', 61],
    ],
  },
  {
    id: 'infosys-sp',
    title: 'Infosys Specialist Programmer',
    company: 'Infosys',
    duration: '180 min',
    questions: '3 coding',
    difficulty: 'Hard',
    status: 'locked',
    score: 0,
    percentile: 0,
    sections: [
      ['Problem 1', 0],
      ['Problem 2', 0],
      ['Problem 3', 0],
    ],
  },
  {
    id: 'capgemini',
    title: 'Capgemini Exceller Mock',
    company: 'Capgemini',
    duration: '100 min',
    questions: '75 questions',
    difficulty: 'Medium',
    status: 'new',
    score: 0,
    percentile: 0,
    sections: [
      ['Pseudo code', 0],
      ['Aptitude', 0],
      ['English', 0],
    ],
  },
];

const attempts = [
  {
    test: 'Amazon SDE Intern Mock',
    date: 'Dec 06',
    score: '74%',
    rank: '#14',
    status: 'Improved',
  },
  {
    test: 'TCS NQT Qualifier',
    date: 'Dec 02',
    score: '68%',
    rank: '#31',
    status: 'Review',
  },
  {
    test: 'Infosys SP Practice',
    date: 'Nov 28',
    score: '61%',
    rank: '#44',
    status: 'Weak DP',
  },
];

const schedule = [
  {
    day: 'Today',
    title: 'Amazon coding section',
    meta: '2 problems · 90 minutes',
  },
  {
    day: 'Sat',
    title: 'TCS NQT full-length',
    meta: 'Aptitude + reasoning + verbal',
  },
  {
    day: 'Mon',
    title: 'Core CS viva mock',
    meta: 'DBMS, OS, CN, OOP',
  },
];

export const MockTestsPage: React.FC = () => {
  const { navigate } = useApp();
  const [activeTest, setActiveTest] = useState(mockTests[0].id);

  const selectedTest = mockTests.find((test) => test.id === activeTest) || mockTests[0];

  const startSelectedTest = () => {
    if (selectedTest.id === 'amazon-sde' || selectedTest.id === 'infosys-sp') {
      navigate('compiler');
      return;
    }

    navigate('aptitude');
  };

  return (
    <div className="space-y-5">
      <PageHeader
        crumb="Practice / Mock Tests"
        title={
          <>
            Company mocks with <span className="text-grad">real pressure</span>
          </>
        }
        sub="Timed sections, percentile rank, weak-topic breakdown and a post-test repair plan for each company pattern."
        actions={
          <>
            <Button variant="secondary" onClick={() => navigate('analytics')}>
              View reports
            </Button>
            <Button onClick={startSelectedTest}>
              <Play className="h-4 w-4 fill-current" />
              Start mock
            </Button>
          </>
        }
      />

      <div className="grid gap-3 md:grid-cols-4">
        <Card>
          <Label>Best percentile</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em] text-grad">86</div>
          <div className="mt-2 text-[12px] text-muted">Amazon SDE mock</div>
        </Card>

        <Card>
          <Label>Mocks taken</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em]">14</div>
          <div className="mt-2 text-[12px] text-muted">+2 this week</div>
        </Card>

        <Card>
          <Label>Average score</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em]">68%</div>
          <div className="mt-2 text-[12px] text-rose">Accuracy drops after 35 min</div>
        </Card>

        <Card glow>
          <Label className="text-brand">Next drive</Label>
          <div className="mt-2 text-lg font-black tracking-[-0.03em]">Amazon · 47 days</div>
          <div className="mt-2 text-[12px] text-muted">Target readiness: 85%</div>
        </Card>
      </div>

      <div className="grid gap-3 xl:grid-cols-[1fr_360px]">
        <div className="space-y-3">
          <Card>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[15px] font-black tracking-[-0.02em]">Available mock tests</div>
                <p className="mt-1 text-[12.5px] text-fg-2">Pick the company pattern you are preparing for this week.</p>
              </div>
              <Badge tone="brand">4 patterns</Badge>
            </div>

            <div className="grid gap-3 lg:grid-cols-2">
              {mockTests.map((test) => {
                const selected = activeTest === test.id;
                const locked = test.status === 'locked';

                return (
                  <button
                    key={test.id}
                    onClick={() => setActiveTest(test.id)}
                    className={cn(
                      'rounded-2xl border p-4 text-left transition-colors',
                      selected
                        ? 'border-brand/40 bg-brand/10 shadow-[var(--shadow-glow)]'
                        : 'border-border bg-surface-2 hover:border-border-2'
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={cn(
                          'grid h-11 w-11 place-items-center rounded-2xl',
                          locked ? 'bg-muted/10 text-muted' : 'bg-brand/15 text-brand'
                        )}
                      >
                        {locked ? <Lock className="h-5 w-5" /> : <FileCheck2 className="h-5 w-5" />}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <div className="truncate text-[14px] font-black tracking-[-0.02em]">{test.title}</div>
                          {test.status === 'recommended' && <Badge tone="brand">Recommended</Badge>}
                          {test.status === 'live' && <Badge tone="violet">Live</Badge>}
                          {test.status === 'new' && <Badge tone="amber">New</Badge>}
                          {test.status === 'locked' && <Badge>Locked</Badge>}
                        </div>

                        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted">
                          <span className="inline-flex items-center gap-1.5">
                            <Building2 className="h-3.5 w-3.5" />
                            {test.company}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock3 className="h-3.5 w-3.5" />
                            {test.duration}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Code2 className="h-3.5 w-3.5" />
                            {test.questions}
                          </span>
                        </div>
                      </div>
                    </div>

                    {test.score > 0 ? (
                      <div className="mt-4">
                        <div className="mb-1 flex justify-between text-[11.5px] font-medium text-muted">
                          <span>Last score</span>
                          <span className="mono">{test.score}% · P{test.percentile}</span>
                        </div>
                        <Progress value={test.score} />
                      </div>
                    ) : (
                      <div className="mt-4 rounded-xl border border-border bg-surface px-3 py-2 text-[12px] font-medium text-muted">
                        Not attempted yet
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </Card>

          <Card>
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-[15px] font-black tracking-[-0.02em]">Recent attempts</div>
                <p className="mt-1 text-[12.5px] text-fg-2">Your latest scores with rank movement.</p>
              </div>
              <Button size="sm" variant="ghost">
                All reports <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>

            <div className="divide-y divide-border">
              {attempts.map((attempt) => (
                <div key={attempt.test} className="grid gap-3 py-3 md:grid-cols-[1fr_72px_72px_92px] md:items-center">
                  <div>
                    <div className="text-[13.5px] font-bold">{attempt.test}</div>
                    <div className="mt-1 text-[12px] text-muted">{attempt.date}</div>
                  </div>
                  <div className="mono text-[13px] font-bold text-fg">{attempt.score}</div>
                  <div className="mono text-[13px] font-bold text-brand">{attempt.rank}</div>
                  <Badge tone={attempt.status === 'Improved' ? 'brand' : attempt.status === 'Review' ? 'amber' : 'rose'}>
                    {attempt.status}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-3">
          <Card glow>
            <div className="flex items-start justify-between gap-3">
              <div>
                <Label className="text-brand">Selected mock</Label>
                <h2 className="mt-2 text-xl font-black leading-tight tracking-[-0.035em]">
                  {selectedTest.title}
                </h2>
                <p className="mt-2 text-[13px] leading-6 text-fg-2">
                  {selectedTest.duration} · {selectedTest.questions} · {selectedTest.difficulty}
                </p>
              </div>
              <Badge tone={selectedTest.difficulty === 'Hard' ? 'rose' : 'amber'}>{selectedTest.difficulty}</Badge>
            </div>

            <div className="mt-5 space-y-4">
              {selectedTest.sections.map(([section, value]) => (
                <div key={section}>
                  <div className="mb-1.5 flex justify-between text-[12.5px] font-medium">
                    <span>{section}</span>
                    <span className="mono text-muted">{value}%</span>
                  </div>
                  <Progress value={Number(value)} weak={Number(value) > 0 && Number(value) < 65} />
                </div>
              ))}
            </div>

            <Button className="mt-5 w-full" onClick={startSelectedTest} disabled={selectedTest.status === 'locked'}>
              {selectedTest.status === 'locked' ? 'Unlock after prerequisite mock' : 'Start selected mock'}
            </Button>
          </Card>

          <Card>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <div className="text-[15px] font-black tracking-[-0.02em]">Mock schedule</div>
                <p className="mt-1 text-[12px] text-muted">Recommended order</p>
              </div>
              <CalendarClock className="h-5 w-5 text-brand" />
            </div>

            <div className="space-y-3">
              {schedule.map((item) => (
                <div key={item.title} className="rounded-2xl border border-border bg-surface-2 p-3">
                  <div className="flex items-center gap-2">
                    <Badge tone={item.day === 'Today' ? 'brand' : 'neutral'}>{item.day}</Badge>
                    <span className="text-[13px] font-bold">{item.title}</span>
                  </div>
                  <p className="mt-2 text-[12px] text-muted">{item.meta}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="mb-3 flex items-center justify-between">
              <div className="text-[15px] font-black tracking-[-0.02em]">Rank snapshot</div>
              <Trophy className="h-5 w-5 text-amber" />
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-2xl border border-border bg-surface-2 p-3">
                <div className="mono text-lg font-bold text-brand">#14</div>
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

      <div className="grid gap-3 md:grid-cols-3">
        <Card className="flex items-start gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/15 text-brand">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[13.5px] font-bold">Post-test repair</div>
            <p className="mt-1 text-[12px] text-muted">Each mock produces a focused repair list, not just a score.</p>
          </div>
        </Card>

        <Card className="flex items-start gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-2/15 text-brand-2">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[13.5px] font-bold">College percentile</div>
            <p className="mt-1 text-[12px] text-muted">Rank is compared against your batch and company track.</p>
          </div>
        </Card>

        <Card className="flex items-start gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-amber/15 text-amber">
            <Flame className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[13.5px] font-bold">Pressure training</div>
            <p className="mt-1 text-[12px] text-muted">Accuracy and speed are tracked across the full timed session.</p>
          </div>
        </Card>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="grid gap-0 md:grid-cols-[1fr_280px]">
          <div className="p-5">
            <Badge tone="brand">AI analysis</Badge>
            <h2 className="mt-3 text-xl font-black tracking-[-0.035em]">Your mock weakness is not speed. It is late-session accuracy.</h2>
            <p className="mt-2 max-w-2xl text-[13.5px] leading-6 text-fg-2">
              Your first 35 minutes stay above 78% accuracy, then drop below 56%. Keep coding mocks in two blocks:
              35 minutes solve, 5 minutes review, then continue.
            </p>
          </div>

          <div className="border-t border-border bg-surface-2 p-5 md:border-l md:border-t-0">
            <div className="flex items-center gap-2 text-[12px] font-bold">
              <GraduationCap className="h-4 w-4 text-brand" />
              Predicted gain
            </div>
            <div className="mono mt-3 text-4xl font-bold tracking-[-0.05em] text-grad">+11%</div>
            <p className="mt-2 text-[12px] leading-5 text-muted">If you complete the next two mocks with review.</p>
            <div className="mt-4 flex items-center gap-2 text-[12px] font-medium text-brand">
              <BarChart3 className="h-4 w-4" />
              Target percentile: 90+
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default MockTestsPage;