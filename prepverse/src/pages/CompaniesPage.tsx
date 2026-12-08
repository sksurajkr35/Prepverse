import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Banknote,
  Building2,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Search,
  Target,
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

type Company = {
  id: string;
  name: string;
  role: string;
  ctc: string;
  location: string;
  eligibility: string;
  drive: string;
  readiness: number;
  tone: 'brand' | 'violet' | 'amber';
  rounds: { name: string; detail: string }[];
  topics: { name: string; weight: number }[];
  questions: string[];
};

const COMPANIES: Company[] = [
  {
    id: 'comp_amazon',
    name: 'Amazon',
    role: 'SDE Intern',
    ctc: '₹18 LPA',
    location: 'Bengaluru / Hyderabad',
    eligibility: '7.0 CGPA, no active backlog',
    drive: 'On-campus · 47 days',
    readiness: 74,
    tone: 'brand',
    rounds: [
      { name: 'Online Assessment', detail: '2 coding problems + work style survey · 90 min' },
      { name: 'Technical Round 1', detail: 'DSA problem solving with follow-up optimisation' },
      { name: 'Technical Round 2', detail: 'System thinking, project deep dive' },
      { name: 'Bar Raiser', detail: 'Leadership principles with STAR answers' },
    ],
    topics: [
      { name: 'Graphs & BFS', weight: 92 },
      { name: 'Dynamic Programming', weight: 78 },
      { name: 'Trees', weight: 71 },
      { name: 'Hashing', weight: 64 },
    ],
    questions: [
      'Course Schedule II',
      'Word Ladder',
      'Number of Islands',
      'LRU Cache',
    ],
  },
  {
    id: 'comp_microsoft',
    name: 'Microsoft',
    role: 'SDE Intern',
    ctc: '₹16 LPA',
    location: 'Hyderabad / Noida',
    eligibility: '7.5 CGPA, 2027 batch',
    drive: 'Pool campus · 62 days',
    readiness: 66,
    tone: 'violet',
    rounds: [
      { name: 'Online Assessment', detail: '3 coding problems · 75 min' },
      { name: 'Technical Round', detail: 'DSA plus OOP design discussion' },
      { name: 'Technical + Managerial', detail: 'Project ownership and debugging approach' },
      { name: 'HR Round', detail: 'Culture fit and relocation preference' },
    ],
    topics: [
      { name: 'Dynamic Programming', weight: 88 },
      { name: 'Strings', weight: 74 },
      { name: 'Linked List', weight: 69 },
      { name: 'OOP Design', weight: 61 },
    ],
    questions: [
      'Edit Distance',
      'Reverse Nodes in k-Group',
      'Longest Palindromic Substring',
      'Design a Parking Lot',
    ],
  },
  {
    id: 'comp_tcs',
    name: 'TCS NQT',
    role: 'Digital / Prime',
    ctc: '₹7 to 11.5 LPA',
    location: 'Pan India',
    eligibility: '6.0 CGPA, all branches',
    drive: 'National test · 21 days',
    readiness: 81,
    tone: 'amber',
    rounds: [
      { name: 'NQT Foundation', detail: 'Numerical, reasoning, verbal with sectional cut-offs' },
      { name: 'Advanced Section', detail: 'Advanced quant and coding for Digital role' },
      { name: 'Technical Interview', detail: 'Core CS, project, one coding question' },
      { name: 'MR + HR', detail: 'Service agreement, location flexibility' },
    ],
    topics: [
      { name: 'Quantitative Aptitude', weight: 94 },
      { name: 'Logical Reasoning', weight: 86 },
      { name: 'Core CS Basics', weight: 72 },
      { name: 'Basic Coding', weight: 58 },
    ],
    questions: [
      'Profit and loss word problems',
      'Series completion sets',
      'DBMS normalization basics',
      'Pattern printing programs',
    ],
  },
  {
    id: 'comp_infosys',
    name: 'Infosys',
    role: 'Specialist Programmer',
    ctc: '₹9.5 LPA',
    location: 'Bengaluru / Pune',
    eligibility: '6.5 CGPA, CS and allied',
    drive: 'Off-campus · open',
    readiness: 63,
    tone: 'violet',
    rounds: [
      { name: 'HackWithInfy Round 1', detail: '3 coding problems · 180 min' },
      { name: 'Round 2', detail: 'Harder algorithmic set, grand finale shortlist' },
      { name: 'Technical Interview', detail: 'DSA, DBMS and project discussion' },
      { name: 'HR Round', detail: 'Role expectation and joining timeline' },
    ],
    topics: [
      { name: 'Greedy & Sorting', weight: 82 },
      { name: 'Dynamic Programming', weight: 76 },
      { name: 'Math & Number Theory', weight: 68 },
      { name: 'DBMS', weight: 59 },
    ],
    questions: [
      'Minimum platforms required',
      'Coin change variations',
      'Prime factor problems',
      'SQL joins and indexing',
    ],
  },
];

export const CompaniesPage: React.FC = () => {
  const { activeCompanyId, openCompanyDetail, navigate } = useApp();
  const [query, setQuery] = useState('');

  const company = useMemo(() => {
    return COMPANIES.find((item) => item.id === activeCompanyId) || COMPANIES[0];
  }, [activeCompanyId]);

  const filtered = COMPANIES.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return item.name.toLowerCase().includes(q) || item.role.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-5">
      <PageHeader
        crumb="Learn / Companies"
        title={
          <>
            Prepare for the <span className="text-grad">exact hiring pattern</span>
          </>
        }
        sub="Round structure, eligibility, topic weightage and repeat questions for the companies visiting your campus."
        actions={
          <>
            <Button variant="secondary" onClick={() => navigate('mock-tests')}>
              Company mocks
            </Button>
            <Button onClick={() => navigate('dsa')}>
              Practice their topics
              <ArrowRight className="h-4 w-4" />
            </Button>
          </>
        }
      />

      <div className="grid gap-3 xl:grid-cols-[340px_1fr]">
        <div className="space-y-3">
          <div className="flex items-center gap-2 rounded-2xl border border-border bg-surface-2 px-3 py-2.5">
            <Search className="h-4 w-4 text-muted" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search company or role..."
              className="w-full bg-transparent text-[13px] text-fg outline-none placeholder:text-muted"
            />
          </div>

          {filtered.map((item) => {
            const active = item.id === company.id;

            return (
              <button
                key={item.id}
                onClick={() => openCompanyDetail(item.id)}
                className={cn(
                  'w-full rounded-2xl border p-4 text-left transition-colors',
                  active
                    ? 'border-brand/40 bg-brand/10 shadow-[var(--shadow-glow)]'
                    : 'border-border bg-surface hover:border-border-2'
                )}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      'grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-[14px] font-black text-white',
                      item.tone === 'amber'
                        ? 'bg-amber'
                        : item.tone === 'violet'
                          ? 'bg-brand-2'
                          : 'bg-brand'
                    )}
                  >
                    {item.name.charAt(0)}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[14px] font-black tracking-[-0.02em]">{item.name}</div>
                    <div className="mt-0.5 truncate text-[12px] text-muted">{item.role}</div>
                    <div className="mono mt-1 text-[12px] font-bold text-fg-2">{item.ctc}</div>
                  </div>
                </div>

                <Progress value={item.readiness} weak={item.readiness < 65} className="mt-4" />
                <div className="mono mt-2 flex justify-between text-[11px] text-muted">
                  <span>{item.readiness}% ready</span>
                  <span>{item.drive.split('·')[1]?.trim() || 'Open'}</span>
                </div>
              </button>
            );
          })}

          {filtered.length === 0 && (
            <Card className="py-10 text-center">
              <div className="text-[13.5px] font-bold">No company matched</div>
              <p className="mt-1 text-[12.5px] text-muted">Try searching Amazon, TCS or Infosys.</p>
            </Card>
          )}
        </div>

        <div className="space-y-3">
          <Card glow>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    'grid h-14 w-14 place-items-center rounded-2xl text-xl font-black text-white',
                    company.tone === 'amber' ? 'bg-amber' : company.tone === 'violet' ? 'bg-brand-2' : 'bg-brand'
                  )}
                >
                  {company.name.charAt(0)}
                </div>
                <div>
                  <h2 className="text-2xl font-black tracking-[-0.04em]">{company.name}</h2>
                  <p className="mt-1 text-[13px] text-fg-2">{company.role}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Badge tone="brand">{company.drive}</Badge>
                    <Badge>{company.ctc}</Badge>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <Label>Your readiness</Label>
                <div className="mono mt-1 text-3xl font-bold tracking-[-0.05em] text-grad">{company.readiness}%</div>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 rounded-2xl border border-border bg-surface-2 p-3">
                <MapPin className="h-4 w-4 shrink-0 text-muted" />
                <div className="min-w-0">
                  <div className="text-[11px] text-muted">Location</div>
                  <div className="truncate text-[12.5px] font-bold">{company.location}</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-2xl border border-border bg-surface-2 p-3">
                <GraduationCap className="h-4 w-4 shrink-0 text-muted" />
                <div className="min-w-0">
                  <div className="text-[11px] text-muted">Eligibility</div>
                  <div className="truncate text-[12.5px] font-bold">{company.eligibility}</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-2xl border border-border bg-surface-2 p-3">
                <Banknote className="h-4 w-4 shrink-0 text-muted" />
                <div className="min-w-0">
                  <div className="text-[11px] text-muted">Package</div>
                  <div className="truncate text-[12.5px] font-bold">{company.ctc}</div>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid gap-3 lg:grid-cols-2">
            <Card>
              <div className="mb-4 flex items-center justify-between">
                <div className="text-[15px] font-black tracking-[-0.02em]">Hiring rounds</div>
                <Badge tone="violet">{company.rounds.length} rounds</Badge>
              </div>

              <div className="space-y-3">
                {company.rounds.map((round, index) => (
                  <div key={round.name} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="mono grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand/15 text-[11px] font-bold text-brand">
                        {index + 1}
                      </div>
                      {index < company.rounds.length - 1 && <div className="mt-1 w-px flex-1 bg-border" />}
                    </div>
                    <div className="pb-3">
                      <div className="text-[13.5px] font-bold">{round.name}</div>
                      <p className="mt-1 text-[12px] leading-5 text-muted">{round.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <div className="mb-4 flex items-center justify-between">
                <div className="text-[15px] font-black tracking-[-0.02em]">Topic weightage</div>
                <Target className="h-5 w-5 text-brand" />
              </div>

              <div className="space-y-3.5">
                {company.topics.map((topic) => (
                  <div key={topic.name}>
                    <div className="mb-1.5 flex justify-between text-[12.5px] font-medium">
                      <span>{topic.name}</span>
                      <span className="mono text-muted">{topic.weight}%</span>
                    </div>
                    <Progress value={topic.weight} />
                  </div>
                ))}
              </div>

              <Button size="sm" variant="secondary" className="mt-5 w-full" onClick={() => navigate('dsa')}>
                Practice these topics
              </Button>
            </Card>
          </div>

          <Card>
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-[15px] font-black tracking-[-0.02em]">Repeat questions</div>
                <p className="mt-1 text-[12.5px] text-fg-2">Reported by students from recent drives.</p>
              </div>
              <Users className="h-5 w-5 text-muted" />
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {company.questions.map((question) => (
                <button
                  key={question}
                  onClick={() => navigate('dsa')}
                  className="flex items-center gap-2.5 rounded-2xl border border-border bg-surface-2 px-4 py-3 text-left transition-colors hover:border-brand/40 hover:text-brand"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" />
                  <span className="text-[13px] font-semibold">{question}</span>
                </button>
              ))}
            </div>
          </Card>

          <Card className="flex flex-wrap items-center gap-4">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-amber/15 text-amber">
              <CalendarDays className="h-5 w-5" />
            </div>
            <div className="min-w-[220px] flex-1">
              <div className="text-[14px] font-black tracking-[-0.02em]">Drive countdown</div>
              <p className="mt-1 text-[12.5px] text-fg-2">
                {company.name} · {company.drive}. Close the readiness gap with a focused weekly plan.
              </p>
            </div>
            <Button variant="secondary" onClick={() => navigate('study-plan')}>
              <Building2 className="h-4 w-4" />
              Build plan
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CompaniesPage;