import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  Mic,
  MessageSquare,
  Play,
  Star,
  Users,
  Video,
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

type Category = 'hr' | 'technical' | 'managerial';

type Question = {
  q: string;
  why: string;
  answer: string;
  tags: string[];
};

const CATEGORIES: { id: Category; label: string; count: number }[] = [
  { id: 'hr', label: 'HR & Behavioural', count: 24 },
  { id: 'technical', label: 'Technical', count: 38 },
  { id: 'managerial', label: 'Managerial', count: 12 },
];

const QUESTIONS: Record<Category, Question[]> = {
  hr: [
    {
      q: 'Tell me about yourself.',
      why: 'Sets the tone for the whole interview. Panels decide in 90 seconds whether you are structured.',
      answer:
        'Present: final-year CS student focused on backend and DSA. Past: built PrepVerse, a placement prep platform with a real code judge, Java backend and MySQL. Future: want to work on systems at scale, which is why Amazon SDE is my target.',
      tags: ['Structure', '90 sec'],
    },
    {
      q: 'Describe a time you failed and what you learned.',
      why: 'Checks ownership. Blaming teammates or tools is an instant red flag.',
      answer:
        'Situation: our hackathon backend crashed during demo. Task: I owned the API layer. Action: I had skipped load testing to ship a feature. Result: we lost the round, I added a test stage to every project since, including PrepVerse CI.',
      tags: ['STAR', 'Ownership'],
    },
    {
      q: 'Why should we hire you over other candidates?',
      why: 'Tests whether you can connect your proof to their need without sounding arrogant.',
      answer:
        'I ship end to end. In PrepVerse I designed the schema, wrote the judge service and the React front end, then containerised it with Docker. I learn fast under deadlines and I document what I build.',
      tags: ['Proof', 'Confidence'],
    },
  ],
  technical: [
    {
      q: 'Walk me through your project architecture.',
      why: 'Panels want to see if you understand trade-offs, not just the stack names.',
      answer:
        'React + TypeScript front end talks to a Spring Boot REST API over JWT. MySQL stores users, submissions and progress. The judge runs code in isolated containers with a timeout. I chose REST over GraphQL because the data shape is stable and caching is simpler.',
      tags: ['System design', 'Trade-offs'],
    },
    {
      q: 'How would you optimise a slow SQL query?',
      why: 'A standard DBMS probe. They expect indexing, EXPLAIN and query rewriting.',
      answer:
        'Run EXPLAIN to find full table scans. Add a composite index matching the WHERE and ORDER BY columns. Avoid SELECT *, push filters before joins, and paginate with keyset instead of OFFSET for large tables.',
      tags: ['DBMS', 'Indexing'],
    },
    {
      q: 'Explain how you would detect a cycle in a directed graph.',
      why: 'Direct DSA check tied to your weakest topic.',
      answer:
        'DFS with three colours: white unvisited, grey in current path, black done. Hitting a grey node means a cycle. Alternatively Kahn\'s algorithm: if topological sort processes fewer than V nodes, a cycle exists.',
      tags: ['Graphs', 'DSA'],
    },
  ],
  managerial: [
    {
      q: 'How do you prioritise when everything is urgent?',
      why: 'Checks judgement and communication under pressure.',
      answer:
        'I separate by impact and reversibility. Irreversible high-impact items first, then I communicate the order to stakeholders so nobody is surprised. In PrepVerse I shipped auth before the leaderboard for exactly this reason.',
      tags: ['Prioritisation'],
    },
    {
      q: 'Tell me about a conflict in a team project.',
      why: 'They want to see you resolve, not win.',
      answer:
        'A teammate wanted MongoDB, I wanted MySQL. Instead of arguing, we listed the queries we needed. Most were relational joins, so MySQL won on evidence. He owned the schema design after that, which kept him invested.',
      tags: ['STAR', 'Teamwork'],
    },
  ],
};

const SESSIONS = [
  { day: 'Thu', title: 'Mock HR round', meta: '30 min · peer panel', icon: Users },
  { day: 'Sat', title: 'Technical mock', meta: '45 min · DSA + project', icon: Video },
  { day: 'Mon', title: 'Self-record answers', meta: '15 min · 3 questions', icon: Mic },
];

export const InterviewPrepPage: React.FC = () => {
  const { navigate } = useApp();
  const [category, setCategory] = useState<Category>('hr');
  const [open, setOpen] = useState<number | null>(0);

  const list = useMemo(() => QUESTIONS[category], [category]);

  const changeCategory = (id: Category) => {
    setCategory(id);
    setOpen(0);
  };

  return (
    <div className="space-y-5">
      <PageHeader
        crumb="Learn / Interview Prep"
        title={
          <>
            Answers built for the <span className="text-grad">panel, not the textbook</span>
          </>
        }
        sub="HR, technical and managerial questions with why they are asked, a STAR-shaped model answer and what the follow-up will be."
        actions={
          <>
            <Button variant="secondary" onClick={() => navigate('core-cs')}>
              Core CS revision
            </Button>
            <Button onClick={() => navigate('ai-mentor')}>
              <Play className="h-4 w-4 fill-current" />
              Practice with AI
            </Button>
          </>
        }
      />

      <div className="grid gap-3 md:grid-cols-4">
        <Card>
          <Label>Interview readiness</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em] text-grad">69%</div>
          <div className="mt-2 text-[12px] text-muted">+6 after last mock</div>
        </Card>

        <Card>
          <Label>Answers prepared</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em]">31</div>
          <div className="mt-2 text-[12px] text-muted">of 74 in your track</div>
        </Card>

        <Card>
          <Label>Mock interviews</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em]">4</div>
          <div className="mt-2 text-[12px] text-amber">Avg rating 3.6 / 5</div>
        </Card>

        <Card glow>
          <Label className="text-brand">Focus this week</Label>
          <div className="mt-2 text-lg font-black tracking-[-0.03em]">STAR answers</div>
          <div className="mt-2 text-[12px] text-muted">Panels flagged vague results</div>
        </Card>
      </div>

      <div className="grid gap-3 xl:grid-cols-[1fr_340px]">
        <Card>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {CATEGORIES.map((item) => (
              <button
                key={item.id}
                onClick={() => changeCategory(item.id)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-[12.5px] font-bold transition-colors',
                  category === item.id
                    ? 'border-brand/40 bg-brand/10 text-fg'
                    : 'border-border bg-surface-2 text-muted hover:text-fg'
                )}
              >
                {item.label}
                <span className="mono text-[11px] text-muted">{item.count}</span>
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {list.map((item, index) => {
              const isOpen = open === index;

              return (
                <div
                  key={item.q}
                  className={cn(
                    'overflow-hidden rounded-2xl border transition-colors',
                    isOpen ? 'border-brand/35 bg-brand/5' : 'border-border bg-surface-2'
                  )}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="flex w-full items-center gap-3 px-4 py-3.5 text-left"
                  >
                    <MessageSquare className={cn('h-4 w-4 shrink-0', isOpen ? 'text-brand' : 'text-muted')} />
                    <span className="flex-1 text-[13.5px] font-bold">{item.q}</span>
                    <div className="hidden gap-1.5 sm:flex">
                      {item.tags.map((tag) => (
                        <Badge key={tag}>{tag}</Badge>
                      ))}
                    </div>
                    <ChevronDown
                      className={cn('h-4 w-4 shrink-0 text-muted transition-transform', isOpen && 'rotate-180 text-brand')}
                    />
                  </button>

                  {isOpen && (
                    <div className="space-y-4 border-t border-border px-4 py-4">
                      <div>
                        <Label className="text-amber">Why they ask it</Label>
                        <p className="mt-1.5 text-[13px] leading-6 text-fg-2">{item.why}</p>
                      </div>
                      <div>
                        <Label className="text-brand">Model answer</Label>
                        <p className="mt-1.5 text-[13px] leading-7 text-fg-2">{item.answer}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Button size="sm" variant="secondary">
                          <Mic className="h-3.5 w-3.5" />
                          Record my answer
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => navigate('ai-mentor')}>
                          Get feedback <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Card>

        <div className="space-y-3">
          <Card>
            <div className="mb-3 flex items-center justify-between">
              <div className="text-[15px] font-black tracking-[-0.02em]">Skill breakdown</div>
              <Star className="h-5 w-5 text-amber" />
            </div>

            <div className="space-y-3.5">
              {[
                { name: 'Communication', value: 78 },
                { name: 'STAR structure', value: 54, weak: true },
                { name: 'Technical depth', value: 72 },
                { name: 'Confidence', value: 66 },
              ].map((skill) => (
                <div key={skill.name}>
                  <div className="mb-1.5 flex justify-between text-[12.5px] font-medium">
                    <span>{skill.name}</span>
                    <span className={cn('mono', skill.weak ? 'text-rose' : 'text-muted')}>{skill.value}%</span>
                  </div>
                  <Progress value={skill.value} weak={skill.weak} />
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <div className="text-[15px] font-black tracking-[-0.02em]">Upcoming sessions</div>
                <p className="mt-1 text-[12px] text-muted">Mock interview schedule</p>
              </div>
              <CalendarClock className="h-5 w-5 text-brand" />
            </div>

            <div className="space-y-3">
              {SESSIONS.map((session) => {
                const Icon = session.icon;
                return (
                  <div key={session.title} className="flex items-center gap-3 rounded-2xl border border-border bg-surface-2 p-3">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[13px] font-bold">{session.title}</div>
                      <div className="text-[11.5px] text-muted">{session.meta}</div>
                    </div>
                    <Badge tone={session.day === 'Thu' ? 'brand' : 'neutral'}>{session.day}</Badge>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card glow>
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand/15 text-brand">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[14px] font-black tracking-[-0.02em]">Last mock feedback</div>
                <p className="mt-1 text-[12.5px] leading-6 text-fg-2">
                  "Strong on project explanation. Results in STAR answers were vague. Quantify every outcome."
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default InterviewPrepPage;