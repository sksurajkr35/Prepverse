import React, { useState } from 'react';
import {
  ArrowRight,
  Bot,
  Brain,
  CheckCircle2,
  Clock3,
  Code2,
  FileCheck2,
  LineChart,
  Play,
  ShieldCheck,
  Sparkles,
  Terminal,
  Trophy,
  Zap,
} from 'lucide-react';

import { useApp } from '../context/AppContext';
import { AuthModal } from '../components/AuthModal';
import { Badge, Button, Card, Progress } from '../components/ui';

type AuthMode = 'login' | 'signup';

const stats = [
  { value: '11', label: 'Languages judged' },
  { value: '50+', label: 'Curated DSA problems' },
  { value: '100+', label: 'Aptitude questions' },
  { value: '<2s', label: 'Average verdict' },
];

const companies = ['Amazon', 'Microsoft', 'TCS NQT', 'Infosys', 'Wipro', 'Capgemini'];

const features = [
  {
    icon: Code2,
    title: 'Real Code Arena',
    body: 'Monaco-style editor, hidden test cases, runtime and memory after every run. No fake practice UI.',
    tone: 'brand',
  },
  {
    icon: FileCheck2,
    title: 'Company-pattern mocks',
    body: 'Timed papers modelled around Amazon, TCS NQT and Infosys-style rounds with sectional cut-offs.',
    tone: 'violet',
  },
  {
    icon: Bot,
    title: 'AI Mentor',
    body: 'Reads your submissions, finds the two topics costing you marks, and rebuilds the next week.',
    tone: 'brand',
  },
];

const codeLines = [
  { n: 1, code: 'int[] twoSum(int[] a, int t) {' },
  { n: 2, code: '  int l = 0, r = a.length - 1;' },
  { n: 3, code: '  while (l < r) {' },
  { n: 4, code: '    int s = a[l] + a[r];' },
  { n: 5, code: '    if (s == t) return new int[]{l + 1, r + 1};' },
  { n: 6, code: '    if (s < t) l++;' },
  { n: 7, code: '    else r--;' },
  { n: 8, code: '  }' },
  { n: 9, code: '  return new int[]{};' },
  { n: 10, code: '}' },
];

const faceColors = [
  'linear-gradient(135deg,#05C49E,#8B5CF6)',
  'linear-gradient(135deg,#8B5CF6,#EC4899)',
  'linear-gradient(135deg,#F59E0B,#F43F5E)',
  'linear-gradient(135deg,#38BDF8,#05C49E)',
];

export const LandingPage: React.FC = () => {
  const { loginDemoUser, isAuthenticated, navigate } = useApp();

  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('signup');
  const [demoLoading, setDemoLoading] = useState(false);

  const openAuth = (mode: AuthMode) => {
    if (isAuthenticated) {
      navigate('dashboard');
      return;
    }
    setAuthMode(mode);
    setAuthOpen(true);
  };

  const startGuestDemo = async () => {
    if (isAuthenticated) {
      navigate('dashboard');
      return;
    }

    setDemoLoading(true);
    try {
      await loginDemoUser();
    } catch {
      // Demo fail hone par login modal khol do
      setAuthMode('login');
      setAuthOpen(true);
    } finally {
      setDemoLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6">
        {/* Nav */}
        <header className="flex items-center gap-5 rounded-2xl border border-border bg-surface/80 px-4 py-3 shadow-[var(--shadow-card)] backdrop-blur-md">
          <a href="#top" className="flex items-center gap-2.5 text-left">
            <div className="bg-grad grid h-8 w-8 place-items-center rounded-xl text-sm font-black text-white shadow-[var(--shadow-glow)]">
              P
            </div>
            <div>
              <div className="text-[15px] font-extrabold tracking-[-0.03em]">PrepVerse</div>
              <div className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-muted">Placement OS</div>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-[13.5px] font-medium text-fg-2 md:flex">
            <a href="#practice" className="transition-colors hover:text-fg">Practice</a>
            <a href="#mocks" className="transition-colors hover:text-fg">Mock tests</a>
            <a href="#mentor" className="transition-colors hover:text-fg">AI Mentor</a>
            <a href="#start" className="transition-colors hover:text-fg">Get started</a>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" onClick={() => openAuth('login')} className="hidden sm:inline-flex">
              Sign in
            </Button>
            <Button onClick={() => openAuth('signup')}>Start free</Button>
          </div>
        </header>

        {/* Hero */}
        <section id="top" className="grid items-center gap-10 py-12 md:grid-cols-[1.05fr_1fr] md:py-20">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-2 py-1 pr-3 text-[12px] font-semibold text-fg-2">
              <span className="bg-grad rounded-full px-2 py-1 text-[9.5px] font-extrabold uppercase tracking-wide text-white">
                New
              </span>
              AI Mentor now reads your submission history
              <ArrowRight className="h-3.5 w-3.5 text-muted" />
            </div>

            <h1 className="mt-5 max-w-3xl text-[42px] font-black leading-[0.98] tracking-[-0.06em] sm:text-[56px] lg:text-[64px]">
              The placement prep stack that <span className="text-grad">actually judges</span> your code.
            </h1>

            <p className="mt-5 max-w-xl text-[15.5px] leading-7 text-fg-2 sm:text-base">
              Real online judge with hidden test cases, company-pattern mock tests, aptitude drills and an AI mentor
              that rewrites your week around your two weakest topics.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button onClick={() => openAuth('signup')} className="px-5 py-3 text-sm">
                Start preparing free <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="secondary" onClick={startGuestDemo} disabled={demoLoading} className="px-5 py-3 text-sm">
                <Play className="h-4 w-4 fill-current" />
                {demoLoading ? 'Opening demo...' : 'Try guest demo'}
              </Button>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-[12.5px] font-medium text-muted">
              <div className="flex pl-2">
                {['A', 'N', 'R', 'K'].map((letter, index) => (
                  <span
                    key={letter}
                    className="-ml-2 grid h-7 w-7 place-items-center rounded-full border-2 border-bg text-[10px] font-black text-white"
                    style={{ background: faceColors[index] }}
                  >
                    {letter}
                  </span>
                ))}
              </div>
              <span className="text-amber">★★★★★</span>
              <span>
                <span className="mono font-bold text-fg">4.8</span> · placeholder rating, early campus users
              </span>
            </div>
          </div>

          {/* Product window */}
          <div className="hairline overflow-hidden rounded-[22px] shadow-[0_60px_120px_-42px_rgba(0,0,0,.9),var(--shadow-glow)] transition-transform duration-500 md:[transform:perspective(1400px)_rotateY(-6deg)_rotateX(2deg)] md:hover:[transform:perspective(1400px)_rotateY(0deg)_rotateX(0deg)]">
            <div className="flex items-center gap-2 border-b border-border bg-surface-2 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              <span className="mono ml-2 truncate text-[11px] font-semibold text-muted">
                prepverse.app/arena/two-sum-ii
              </span>
            </div>

            <div className="bg-surface-2 p-4">
              <div className="mb-3 flex items-center gap-2">
                <Badge tone="amber">Medium</Badge>
                <span className="text-[13.5px] font-extrabold">Two Sum II</span>
                <span className="mono ml-auto text-[11px] font-bold text-brand">● Accepted</span>
              </div>

              <div className="overflow-hidden rounded-2xl border border-border bg-bg">
                <div className="grid grid-cols-[42px_1fr] py-3 font-mono text-[11.5px] leading-6">
                  <div className="select-none border-r border-border pr-3 text-right text-muted">
                    {codeLines.map((line) => (
                      <div key={line.n}>{line.n}</div>
                    ))}
                  </div>
                  <div className="overflow-x-auto px-4 text-fg-2">
                    {codeLines.map((line) => (
                      <div
                        key={line.n}
                        className={line.n === 5 ? 'whitespace-pre rounded bg-brand/10 px-1 text-fg' : 'whitespace-pre px-1'}
                      >
                        {line.code}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-surface px-3 py-2 text-[11px] font-semibold text-fg-2">
                  Tests <span className="mono text-brand">12/12</span>
                </div>
                <div className="rounded-xl border border-border bg-surface px-3 py-2 text-[11px] font-semibold text-fg-2">
                  Runtime <span className="mono text-fg">4 ms</span>
                </div>
                <div className="rounded-xl border border-border bg-surface px-3 py-2 text-[11px] font-semibold text-fg-2">
                  Memory <span className="mono text-fg">41 MB</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Companies */}
        <section className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-4 text-[13px] font-bold tracking-wide text-muted">
          <span className="font-semibold text-muted/80">Practising for</span>
          {companies.map((company) => (
            <span key={company} className="opacity-70">
              {company}
            </span>
          ))}
        </section>

        {/* Stats */}
        <section className="mt-5 grid overflow-hidden rounded-[22px] border border-border bg-surface shadow-[var(--shadow-card)] sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`p-6 text-center ${index < stats.length - 1 ? 'border-b border-border lg:border-b-0 lg:border-r' : ''}`}
            >
              <div className="mono text-[30px] font-bold tracking-[-0.05em] text-grad">{stat.value}</div>
              <div className="mt-1 text-[12px] font-semibold text-muted">{stat.label}</div>
            </div>
          ))}
        </section>

        {/* Bento */}
        <section id="practice" className="scroll-mt-6 py-16">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <Badge tone="brand">Built for campus placements</Badge>
            <h2 className="mt-4 text-[34px] font-black leading-tight tracking-[-0.05em] sm:text-[42px]">
              Everything a campus drive throws at you.
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-fg-2">
              One workspace for OA rounds, aptitude cut-offs, core CS vivas and HR. No tab-switching between five sites.
            </p>
          </div>

          <div className="grid gap-3 lg:grid-cols-3">
            <Card glow className="lg:col-span-2">
              <div className="grid gap-6 md:grid-cols-[1fr_260px]">
                <div>
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/15 text-brand">
                    <Terminal className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold tracking-[-0.035em]">Code Arena with a real judge</h3>
                  <p className="mt-2 max-w-md text-[13.5px] leading-6 text-fg-2">
                    Monaco-style editor, 11 languages, hidden test cases, runtime and memory on every run. Same loop as a
                    real OA.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Badge tone="brand">Case 1 passed</Badge>
                    <Badge tone="brand">Case 2 passed</Badge>
                    <Badge tone="brand">Case 3 passed</Badge>
                    <Badge>+9 hidden</Badge>
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-bg p-4">
                  <div className="mb-3 flex items-center gap-2 text-[12px] font-bold">
                    <CheckCircle2 className="h-4 w-4 text-brand" />
                    Accepted
                  </div>
                  <div className="space-y-3">
                    {[
                      { label: 'Runtime', value: 91 },
                      { label: 'Memory', value: 78 },
                      { label: 'Accuracy', value: 100 },
                    ].map((row) => (
                      <div key={row.label}>
                        <div className="mb-1 flex justify-between text-[11.5px] text-muted">
                          <span>{row.label}</span>
                          <span className="mono">{row.value}%</span>
                        </div>
                        <Progress value={row.value} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            <Card id="mentor" className="scroll-mt-6">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-2/15 text-brand-2">
                <Bot className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-xl font-extrabold tracking-[-0.035em]">AI Mentor</h3>
              <div className="mt-4 space-y-2 text-[12.5px]">
                <div className="bg-grad ml-auto max-w-[88%] rounded-2xl rounded-tr-md px-3 py-2 text-white">
                  Why do I keep failing graph problems?
                </div>
                <div className="max-w-[92%] rounded-2xl rounded-tl-md border border-border bg-surface-2 px-3 py-2 text-fg-2">
                  You&apos;re 0/4 on BFS with implicit graphs. Start with Word Ladder, then Rotting Oranges. I&apos;ve
                  moved both to Tuesday.
                </div>
              </div>
            </Card>

            <Card id="mocks" className="scroll-mt-6">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-amber/15 text-amber">
                <Clock3 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-xl font-extrabold tracking-[-0.035em]">Timed company mocks</h3>
              <p className="mt-2 text-[13.5px] leading-6 text-fg-2">
                Sectional cut-offs, negative marking and percentile rank after every attempt.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge tone="violet">Amazon SDE</Badge>
                <Badge tone="brand">TCS NQT</Badge>
                <Badge tone="amber">Infosys SP</Badge>
              </div>
            </Card>

            <Card className="lg:col-span-2">
              <div className="grid gap-6 md:grid-cols-[1fr_220px] md:items-center">
                <div>
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-sky-500/15 text-sky-400">
                    <LineChart className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold tracking-[-0.035em]">
                    Readiness score, not just a streak counter
                  </h3>
                  <p className="mt-2 max-w-lg text-[13.5px] leading-6 text-fg-2">
                    Weighted across DSA, aptitude and core CS, mapped to the company you&apos;re targeting. You always
                    know how far you are.
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-surface-2 p-4">
                  <div className="mb-3 flex items-center justify-between text-[12px] font-bold">
                    <span>Amazon readiness</span>
                    <span className="mono text-brand">74%</span>
                  </div>
                  <Progress value={74} />
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px]">
                    <div className="rounded-xl bg-surface p-2">
                      <div className="mono font-bold text-brand">82%</div>
                      <div className="mt-1 text-muted">DSA</div>
                    </div>
                    <div className="rounded-xl bg-surface p-2">
                      <div className="mono font-bold text-fg">71%</div>
                      <div className="mt-1 text-muted">Apt</div>
                    </div>
                    <div className="rounded-xl bg-surface p-2">
                      <div className="mono font-bold text-amber">64%</div>
                      <div className="mt-1 text-muted">CS</div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Feature grid */}
        <section className="grid gap-3 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title}>
                <div
                  className={`grid h-10 w-10 place-items-center rounded-2xl ${
                    feature.tone === 'brand' ? 'bg-brand/15 text-brand' : 'bg-brand-2/15 text-brand-2'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-[16px] font-extrabold tracking-[-0.025em]">{feature.title}</h3>
                <p className="mt-2 text-[13.5px] leading-6 text-fg-2">{feature.body}</p>
              </Card>
            );
          })}
        </section>

        {/* CTA */}
        <section id="start" className="scroll-mt-6 py-16">
          <div className="hairline overflow-hidden rounded-[26px] p-8 text-center shadow-[var(--shadow-glow)] sm:p-12">
            <div className="bg-grad mx-auto grid h-14 w-14 place-items-center rounded-2xl text-white shadow-[var(--shadow-glow)]">
              <Sparkles className="h-7 w-7" />
            </div>
            <h2 className="mx-auto mt-6 max-w-2xl text-[34px] font-black leading-tight tracking-[-0.05em] sm:text-[44px]">
              Stop collecting tutorials. Start clearing rounds.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-fg-2">
              PrepVerse turns placement prep into a measurable system: practice, judge, repair weak topics, repeat.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button onClick={() => openAuth('signup')} className="px-5 py-3 text-sm">
                Create free account <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="secondary" onClick={startGuestDemo} disabled={demoLoading} className="px-5 py-3 text-sm">
                <Zap className="h-4 w-4 text-brand" />
                Instant guest demo
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="flex flex-col gap-4 border-t border-border py-8 text-[12.5px] text-muted md:flex-row md:items-center md:justify-between">
          <div>
            <div className="font-bold text-fg">PrepVerse</div>
            <div className="mt-1">Placement OS for campus preparation.</div>
          </div>
          <div className="flex flex-wrap gap-5">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-brand" /> Real judge
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Brain className="h-4 w-4 text-brand-2" /> AI Mentor
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Trophy className="h-4 w-4 text-amber" /> Company mocks
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-brand" /> Fast feedback
            </span>
          </div>
        </footer>
      </div>

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} initialMode={authMode} />
    </div>
  );
};

export default LandingPage;