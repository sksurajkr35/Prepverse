import React, { useEffect, useRef, useState } from 'react';
import {
  Bot,
  CalendarCheck,
  Code2,
  Lightbulb,
  Send,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';

import { useApp } from '../context/AppContext';
import {
  Avatar,
  Badge,
  Button,
  Card,
  Label,
  PageHeader,
  Progress,
  cn,
} from '../components/ui';

type Message = {
  id: number;
  role: 'user' | 'mentor';
  text: string;
};

const SUGGESTIONS = [
  'Why do I keep failing graph problems?',
  'Build my plan for the Amazon drive',
  'Review my last mock test',
  'Explain Kahn\'s algorithm simply',
];

const INITIAL: Message[] = [
  {
    id: 1,
    role: 'mentor',
    text: 'I read your last 14 submissions. You are 0 for 4 on BFS with implicit graphs and your mock accuracy drops after 35 minutes. Want a plan for this week, or should we fix one topic right now?',
  },
];

const REPLIES: Record<string, string> = {
  graph:
    'Your graph failures share one pattern: you build the adjacency list correctly but model state wrong. In Word Ladder the node is a word, not a letter. Solve Word Ladder, then Rotting Oranges, then Course Schedule II in that order. I have moved all three to Tuesday.',
  plan:
    'Amazon drive is in 47 days. Current readiness 74%, target 85%. Plan: weeks 1 to 2 Graphs and DP repair (6 problems each), week 3 timed Amazon mocks twice, week 4 Bar Raiser STAR answers and system design basics. I have added this to your study plan.',
  mock:
    'Last mock: 74%, percentile 86. First 35 minutes at 78% accuracy, then 56%. Not a knowledge gap, a pacing gap. Next mock, stop at 35 minutes, review wrong cases for 5 minutes, then continue. Expect +8 to +11%.',
  kahn:
    'Kahn\'s algorithm: count incoming edges for every node. Put all nodes with zero incoming edges in a queue. Pop one, reduce the count of its neighbours, push any that hit zero. If you process fewer nodes than the total, there is a cycle. Time O(V + E).',
  default:
    'Got it. Based on your profile the highest-impact move is still Graphs: it gives +6 readiness for about 3 hours of work. Say "plan" and I will schedule it, or ask me about any topic.',
};

const pickReply = (text: string) => {
  const t = text.toLowerCase();
  if (t.includes('graph')) return REPLIES.graph;
  if (t.includes('plan') || t.includes('amazon')) return REPLIES.plan;
  if (t.includes('mock') || t.includes('review')) return REPLIES.mock;
  if (t.includes('kahn') || t.includes('explain')) return REPLIES.kahn;
  return REPLIES.default;
};

export const AIMentorPage: React.FC = () => {
  const { user, navigate } = useApp();
  const [messages, setMessages] = useState<Message[]>(INITIAL);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, typing]);

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean || typing) return;

    const userMessage: Message = { id: Date.now(), role: 'user', text: clean };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setTyping(true);

    window.setTimeout(() => {
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'mentor', text: pickReply(clean) }]);
      setTyping(false);
    }, 900);
  };

  const onKey = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      send(input);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        crumb="Learn / AI Mentor"
        title={
          <>
            A mentor that reads your <span className="text-grad">submission history</span>
          </>
        }
        sub="Not a generic chatbot. It knows your weak topics, mock scores and drive date, and rewrites your week around them."
        actions={
          <>
            <Button variant="secondary" onClick={() => navigate('study-plan')}>
              <CalendarCheck className="h-4 w-4" />
              Open study plan
            </Button>
          </>
        }
      />

      <div className="grid gap-3 xl:grid-cols-[1fr_320px]">
        <Card className="flex min-h-[640px] flex-col overflow-hidden p-0">
          <div className="flex items-center gap-3 border-b border-border bg-surface-2 px-5 py-3.5">
            <div className="bg-grad grid h-9 w-9 place-items-center rounded-xl text-white shadow-[var(--shadow-glow)]">
              <Bot className="h-4.5 w-4.5" />
            </div>
            <div>
              <div className="text-[14px] font-black tracking-[-0.02em]">PrepVerse Mentor</div>
              <div className="flex items-center gap-1.5 text-[11.5px] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                Context: 14 submissions, 4 mocks, Amazon track
              </div>
            </div>
            <Badge tone="brand" className="ml-auto">AI</Badge>
          </div>

          <div className="custom-scrollbar flex-1 space-y-4 overflow-y-auto px-5 py-5">
            {messages.map((message) => {
              const mine = message.role === 'user';
              return (
                <div key={message.id} className={cn('flex items-end gap-2.5', mine && 'flex-row-reverse')}>
                  {mine ? (
                    <Avatar name={user?.name || 'Suraj R'} size={28} />
                  ) : (
                    <div className="bg-grad grid h-7 w-7 shrink-0 place-items-center rounded-[10px] text-white">
                      <Sparkles className="h-3.5 w-3.5" />
                    </div>
                  )}
                  <div
                    className={cn(
                      'max-w-[78%] rounded-2xl px-4 py-3 text-[13.5px] leading-6',
                      mine
                        ? 'bg-grad rounded-br-md text-white'
                        : 'rounded-bl-md border border-border bg-surface-2 text-fg-2'
                    )}
                  >
                    {message.text}
                  </div>
                </div>
              );
            })}

            {typing && (
              <div className="flex items-end gap-2.5">
                <div className="bg-grad grid h-7 w-7 place-items-center rounded-[10px] text-white">
                  <Sparkles className="h-3.5 w-3.5" />
                </div>
                <div className="flex gap-1 rounded-2xl rounded-bl-md border border-border bg-surface-2 px-4 py-3.5">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted [animation-delay:120ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted [animation-delay:240ms]" />
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <div className="border-t border-border bg-surface-2 p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {SUGGESTIONS.map((item) => (
                <button
                  key={item}
                  onClick={() => send(item)}
                  className="rounded-xl border border-border bg-surface px-3 py-1.5 text-[12px] font-semibold text-fg-2 transition-colors hover:border-brand/40 hover:text-fg"
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex items-end gap-2 rounded-2xl border border-border bg-surface p-2 focus-within:border-brand">
              <textarea
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={onKey}
                rows={1}
                placeholder="Ask about a topic, a mock, or your plan..."
                className="custom-scrollbar max-h-32 min-h-[40px] flex-1 resize-none bg-transparent px-2 py-2 text-[13.5px] text-fg outline-none placeholder:text-muted"
              />
              <Button size="sm" onClick={() => send(input)} disabled={!input.trim() || typing}>
                <Send className="h-3.5 w-3.5" />
                Send
              </Button>
            </div>
            <div className="mt-2 text-[11px] text-muted">Enter to send, Shift+Enter for a new line.</div>
          </div>
        </Card>

        <div className="space-y-3">
          <Card glow>
            <Label className="text-brand">Mentor snapshot</Label>
            <div className="mt-2 text-lg font-black tracking-[-0.03em]">Readiness 74% → 85%</div>
            <Progress value={74} className="mt-3" />
            <div className="mono mt-2 flex justify-between text-[11px] text-muted">
              <span>47 days left</span>
              <span>+11 needed</span>
            </div>
          </Card>

          <Card>
            <div className="mb-3 flex items-center justify-between">
              <div className="text-[15px] font-black tracking-[-0.02em]">Weak topics</div>
              <Target className="h-5 w-5 text-rose" />
            </div>
            <div className="space-y-3.5">
              {[
                { name: 'Graphs (BFS)', value: 48 },
                { name: 'Dynamic Programming', value: 42 },
                { name: 'Data Interpretation', value: 59 },
              ].map((topic) => (
                <div key={topic.name}>
                  <div className="mb-1.5 flex justify-between text-[12.5px] font-medium">
                    <span>{topic.name}</span>
                    <span className="mono text-rose">{topic.value}%</span>
                  </div>
                  <Progress value={topic.value} weak />
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="mb-3 flex items-center justify-between">
              <div className="text-[15px] font-black tracking-[-0.02em]">Suggested now</div>
              <Lightbulb className="h-5 w-5 text-amber" />
            </div>
            <div className="space-y-2">
              {[
                { title: 'Word Ladder', meta: 'BFS · Hard · 1,250 pts' },
                { title: 'Rotting Oranges', meta: 'BFS · Medium · 850 pts' },
                { title: 'Edit Distance', meta: 'DP · Hard · 1,250 pts' },
              ].map((item) => (
                <button
                  key={item.title}
                  onClick={() => navigate('dsa')}
                  className="flex w-full items-center gap-3 rounded-2xl border border-border bg-surface-2 px-3 py-2.5 text-left transition-colors hover:border-brand/40"
                >
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand">
                    <Code2 className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-bold">{item.title}</div>
                    <div className="text-[11.5px] text-muted">{item.meta}</div>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          <Card className="flex items-start gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand-2/15 text-brand-2">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[13.5px] font-bold">Predicted gain</div>
              <p className="mt-1 text-[12px] leading-5 text-muted">
                +9% readiness if both focused sessions finish before Sunday.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AIMentorPage;