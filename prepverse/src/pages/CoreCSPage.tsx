import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Cpu,
  Database,
  Layers,
  Network,
  Play,
  ShieldCheck,
  Sparkles,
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

type Subject = {
  id: string;
  name: string;
  short: string;
  icon: React.ElementType;
  mastery: number;
  topics: { name: string; value: number }[];
  questions: { q: string; a: string }[];
};

const SUBJECTS: Subject[] = [
  {
    id: 'dbms',
    name: 'Database Management',
    short: 'DBMS',
    icon: Database,
    mastery: 68,
    topics: [
      { name: 'Normalization', value: 74 },
      { name: 'Indexing', value: 61 },
      { name: 'Transactions & ACID', value: 58 },
      { name: 'Joins & Query Plans', value: 79 },
    ],
    questions: [
      {
        q: 'What is the difference between DELETE, TRUNCATE and DROP?',
        a: 'DELETE removes selected rows and can be rolled back. TRUNCATE removes all rows quickly without logging each row. DROP removes the table structure itself along with the data.',
      },
      {
        q: 'Explain ACID properties with one real example.',
        a: 'Atomicity means a bank transfer either completes fully or not at all. Consistency keeps total balance valid. Isolation prevents two transfers from reading dirty intermediate state. Durability keeps the committed transfer after a crash.',
      },
      {
        q: 'When would a clustered index hurt performance?',
        a: 'On a table with heavy random inserts, because rows must stay physically ordered, causing page splits and extra write cost.',
      },
    ],
  },
  {
    id: 'os',
    name: 'Operating Systems',
    short: 'OS',
    icon: Cpu,
    mastery: 62,
    topics: [
      { name: 'Process vs Thread', value: 76 },
      { name: 'Deadlock', value: 54 },
      { name: 'Paging & Virtual Memory', value: 57 },
      { name: 'Scheduling Algorithms', value: 65 },
    ],
    questions: [
      {
        q: 'What are the four necessary conditions for deadlock?',
        a: 'Mutual exclusion, hold and wait, no preemption, and circular wait. Breaking any one condition prevents deadlock.',
      },
      {
        q: 'Difference between paging and segmentation?',
        a: 'Paging splits memory into fixed-size pages and removes external fragmentation. Segmentation splits memory into variable logical units such as code and stack, which maps better to program structure.',
      },
      {
        q: 'Why is a thread called a lightweight process?',
        a: 'Threads of the same process share code, data and open files, so creating or switching between them costs much less than a full process context switch.',
      },
    ],
  },
  {
    id: 'cn',
    name: 'Computer Networks',
    short: 'CN',
    icon: Network,
    mastery: 59,
    topics: [
      { name: 'TCP vs UDP', value: 72 },
      { name: 'OSI & TCP/IP Model', value: 66 },
      { name: 'DNS & HTTP', value: 61 },
      { name: 'Subnetting', value: 44 },
    ],
    questions: [
      {
        q: 'Explain the TCP three-way handshake.',
        a: 'Client sends SYN with its sequence number, server replies SYN-ACK with its own sequence number, client sends ACK. After this both sides agree on sequence numbers and the connection is established.',
      },
      {
        q: 'What happens when you type a URL in the browser?',
        a: 'DNS resolution, TCP connection, TLS handshake for HTTPS, HTTP request, server response, then browser parsing, rendering and loading of further assets.',
      },
      {
        q: 'Why does video streaming prefer UDP?',
        a: 'UDP avoids retransmission and ordering delays. A dropped frame is less damaging than the latency added by TCP recovery.',
      },
    ],
  },
  {
    id: 'oops',
    name: 'OOP Concepts',
    short: 'OOP',
    icon: Layers,
    mastery: 71,
    topics: [
      { name: 'Inheritance', value: 80 },
      { name: 'Polymorphism', value: 74 },
      { name: 'Abstraction vs Encapsulation', value: 63 },
      { name: 'SOLID Principles', value: 58 },
    ],
    questions: [
      {
        q: 'Difference between abstraction and encapsulation?',
        a: 'Abstraction hides complexity by exposing only relevant behaviour. Encapsulation hides internal state by restricting direct access to fields and exposing controlled methods.',
      },
      {
        q: 'Explain runtime polymorphism with an example.',
        a: 'A Shape reference can point to Circle or Square. The overridden area method resolved at runtime decides which implementation executes.',
      },
      {
        q: 'What is the Liskov Substitution Principle?',
        a: 'A subclass must be usable anywhere its parent is expected without breaking behaviour. A Square that silently changes Rectangle width and height violates it.',
      },
    ],
  },
];

export const CoreCSPage: React.FC = () => {
  const { activeSubjectId, openSubjectDetail, navigate } = useApp();
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);

  const subject = useMemo(() => {
    return SUBJECTS.find((item) => item.id === activeSubjectId) || SUBJECTS[0];
  }, [activeSubjectId]);

  const selectSubject = (id: string) => {
    setOpenQuestion(0);
    openSubjectDetail(id);
  };

  const SubjectIcon = subject.icon;

  return (
    <div className="space-y-5">
      <PageHeader
        crumb="Learn / Core CS"
        title={
          <>
            Core CS answers that <span className="text-grad">survive a viva</span>
          </>
        }
        sub="DBMS, OS, CN and OOP in interview-answer format: short definition, real example, and the follow-up the panel actually asks."
        actions={
          <>
            <Button variant="secondary" onClick={() => navigate('interview')}>
              Interview prep
            </Button>
            <Button onClick={() => navigate('mock-tests')}>
              <Play className="h-4 w-4 fill-current" />
              Core CS mock
            </Button>
          </>
        }
      />

      <div className="grid gap-3 md:grid-cols-4">
        {SUBJECTS.map((item) => {
          const Icon = item.icon;
          const active = item.id === subject.id;

          return (
            <button
              key={item.id}
              onClick={() => selectSubject(item.id)}
              className={cn(
                'rounded-2xl border p-4 text-left transition-colors',
                active
                  ? 'border-brand/40 bg-brand/10 shadow-[var(--shadow-glow)]'
                  : 'border-border bg-surface hover:border-border-2'
              )}
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    'grid h-11 w-11 place-items-center rounded-2xl',
                    active ? 'bg-brand/20 text-brand' : 'bg-surface-3 text-fg-2'
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[14px] font-black tracking-[-0.02em]">{item.short}</div>
                  <div className="mt-0.5 truncate text-[11.5px] text-muted">{item.name}</div>
                </div>
              </div>

              <Progress value={item.mastery} weak={item.mastery < 62} className="mt-4" />
              <div className="mono mt-2 text-[11.5px] text-muted">{item.mastery}% mastery</div>
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 xl:grid-cols-[1fr_340px]">
        <Card>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/15 text-brand">
                <SubjectIcon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[16px] font-black tracking-[-0.025em]">{subject.name}</div>
                <p className="mt-0.5 text-[12.5px] text-muted">Most asked questions in campus interviews</p>
              </div>
            </div>
            <Badge tone="brand">{subject.questions.length} answers</Badge>
          </div>

          <div className="space-y-2">
            {subject.questions.map((item, index) => {
              const open = openQuestion === index;

              return (
                <div
                  key={item.q}
                  className={cn(
                    'overflow-hidden rounded-2xl border transition-colors',
                    open ? 'border-brand/35 bg-brand/5' : 'border-border bg-surface-2'
                  )}
                >
                  <button
                    onClick={() => setOpenQuestion(open ? null : index)}
                    className="flex w-full items-center gap-3 px-4 py-3.5 text-left"
                  >
                    <span className="mono text-[11px] font-bold text-muted">Q{index + 1}</span>
                    <span className="flex-1 text-[13.5px] font-bold">{item.q}</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 shrink-0 text-muted transition-transform',
                        open && 'rotate-180 text-brand'
                      )}
                    />
                  </button>

                  {open && (
                    <div className="border-t border-border px-4 py-4">
                      <p className="text-[13px] leading-7 text-fg-2">{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-5 rounded-2xl border border-brand/25 bg-brand/10 p-4">
            <div className="flex items-center gap-2 text-[13px] font-bold text-brand">
              <Sparkles className="h-4 w-4" />
              Viva tip
            </div>
            <p className="mt-2 text-[12.5px] leading-6 text-fg-2">
              Answer in three beats: one-line definition, one real example, one trade-off. Panels mark the trade-off, not the
              textbook line.
            </p>
          </div>
        </Card>

        <div className="space-y-3">
          <Card>
            <div className="mb-3 flex items-center justify-between">
              <div className="text-[15px] font-black tracking-[-0.02em]">Topic breakdown</div>
              <Badge>{subject.short}</Badge>
            </div>

            <div className="space-y-3.5">
              {subject.topics.map((topic) => (
                <div key={topic.name}>
                  <div className="mb-1.5 flex justify-between text-[12.5px] font-medium">
                    <span>{topic.name}</span>
                    <span className={cn('mono', topic.value < 60 ? 'text-rose' : 'text-muted')}>{topic.value}%</span>
                  </div>
                  <Progress value={topic.value} weak={topic.value < 60} />
                </div>
              ))}
            </div>
          </Card>

          <Card glow>
            <Label className="text-brand">Weakest area</Label>
            <div className="mt-2 text-lg font-black tracking-[-0.03em]">
              {subject.topics.reduce((low, item) => (item.value < low.value ? item : low)).name}
            </div>
            <p className="mt-2 text-[12.5px] leading-6 text-fg-2">
              Revise this before the next core CS round. It appears in most campus interview sets for {subject.short}.
            </p>
            <Button size="sm" className="mt-4" onClick={() => navigate('ai-mentor')}>
              Ask AI Mentor
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Card>

          <Card className="flex items-start gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-amber/15 text-amber">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[13.5px] font-bold">Panel favourite</div>
              <p className="mt-1 text-[12px] leading-5 text-muted">
                DBMS normalization and OS deadlock appear in roughly every second campus interview.
              </p>
            </div>
          </Card>
        </div>
      </div>

      <Card className="flex flex-wrap items-center gap-4">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-2/15 text-brand-2">
          <BookOpen className="h-5 w-5" />
        </div>
        <div className="min-w-[220px] flex-1">
          <div className="text-[14px] font-black tracking-[-0.02em]">Build a one-page revision sheet</div>
          <p className="mt-1 text-[12.5px] text-fg-2">
            Pull your weakest topic from each subject into a single sheet you can revise the night before a drive.
          </p>
        </div>
        <Button variant="secondary" onClick={() => navigate('study-plan')}>
          Add to study plan
        </Button>
      </Card>
    </div>
  );
};

export default CoreCSPage;