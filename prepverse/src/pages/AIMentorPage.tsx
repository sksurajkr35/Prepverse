import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Bot,
  CalendarCheck,
  Code2,
  Lightbulb,
  Loader2,
  PanelRightClose,
  PanelRightOpen,
  RotateCcw,
  Send,
  Sparkles,
  Target,
  TrendingUp,
  WifiOff,
  Zap,
} from 'lucide-react';

import { useApp } from '../context/AppContext';
import { askMentor, ChatMessage } from '../services/aiService';
import { Avatar, Badge, Button, Progress, cn } from '../components/ui';

type Message = {
  id: number;
  role: 'user' | 'mentor';
  text: string;
  offline?: boolean;
};

const QUICK_PROMPTS = [
  {
    label: 'Fix my weak topics',
    prompt:
      'Based on my recent performance, create a focused plan to improve Graphs (BFS) and Dynamic Programming.',
  },
  {
    label: 'Amazon plan',
    prompt: 'Build a day-by-day preparation plan for my upcoming Amazon drive.',
  },
  {
    label: 'Review my mock',
    prompt:
      'Review my recent mock-test performance and tell me the three most important improvements.',
  },
  {
    label: "Explain Kahn's algorithm",
    prompt:
      "Explain Kahn's algorithm simply, with intuition, steps and one small example.",
  },
];

const INITIAL_MESSAGES: Message[] = [
  {
    id: 1,
    role: 'mentor',
    text: 'I reviewed your recent preparation data. Your biggest opportunities are BFS on implicit graphs, Dynamic Programming patterns and accuracy after the first 35 minutes of a mock.\n\nWhat would you like to work on first?',
  },
];

const WEAK_TOPICS = [
  { name: 'Graphs: BFS', value: 48, note: 'Needs 4 focused problems' },
  { name: 'Dynamic Programming', value: 42, note: 'Needs pattern revision' },
  { name: 'Data Interpretation', value: 59, note: 'Needs speed practice' },
];

const RECOMMENDED = [
  { title: 'Word Ladder', meta: 'BFS · Hard' },
  { title: 'Rotting Oranges', meta: 'BFS · Medium' },
  { title: 'Edit Distance', meta: 'DP · Hard' },
];

// ─── sessionStorage helpers ───────────────────────────────────────────────────

function storageKey(email?: string): string {
  return `pv_mentor_chat_${email ?? 'guest'}`;
}

function loadMessages(email?: string): Message[] {
  try {
    const raw = sessionStorage.getItem(storageKey(email));
    if (!raw) return INITIAL_MESSAGES;
    const parsed = JSON.parse(raw) as Message[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_MESSAGES;
  } catch {
    return INITIAL_MESSAGES;
  }
}

function saveMessages(messages: Message[], email?: string): void {
  try {
    sessionStorage.setItem(storageKey(email), JSON.stringify(messages));
  } catch {
    // sessionStorage full — ignore silently
  }
}

function clearMessages(email?: string): void {
  try {
    sessionStorage.removeItem(storageKey(email));
  } catch {
    // ignore
  }
}

// ─── history converter ────────────────────────────────────────────────────────

function toHistory(messages: Message[]): ChatMessage[] {
  return messages
    .filter((m) => !m.offline && m.text.trim().length > 0)
    .slice(-12)
    .map((m) => ({
      role: m.role === 'user' ? 'user' : 'model',
      content: m.text,
    }));
}

// ─── Component ────────────────────────────────────────────────────────────────

export const AIMentorPage: React.FC = () => {
  const { user, navigate } = useApp();

  const [messages, setMessages] = useState<Message[]>(() =>
    loadMessages(user?.email)
  );
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [showInsights, setShowInsights] = useState(true);

  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Scroll to bottom when messages or typing indicator changes
  useEffect(() => {
    const box = scrollRef.current;
    if (!box) return;
    const frame = window.requestAnimationFrame(() => {
      box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [messages, typing]);

  // Persist messages to sessionStorage whenever they change
  useEffect(() => {
    saveMessages(messages, user?.email);
  }, [messages, user?.email]);

  const resetTextareaHeight = () => {
    const el = textareaRef.current;
    if (el) el.style.height = 'auto';
  };

  const send = useCallback(
    async (text: string) => {
      const clean = text.trim();
      if (!clean || typing) return;

      const history = toHistory(messages);

      const userMsg: Message = {
        id: Date.now(),
        role: 'user',
        text: clean,
      };

      setMessages((prev) => {
        const next = [...prev, userMsg];
        saveMessages(next, user?.email);
        return next;
      });
      setInput('');
      resetTextareaHeight();
      setTyping(true);
      setIsOffline(false);

      try {
        const response = await askMentor(clean, history);

        const mentorMsg: Message = {
          id: Date.now() + 1,
          role: 'mentor',
          text:
            response.reply.trim() ||
            'I could not generate a response. Please try again.',
          offline: response.offline,
        };

        setMessages((prev) => {
          const next = [...prev, mentorMsg];
          saveMessages(next, user?.email);
          return next;
        });
        setIsOffline(response.offline ?? false);
      } catch {
        const errMsg: Message = {
          id: Date.now() + 1,
          role: 'mentor',
          text: 'The mentor request failed. Check the backend connection and try again.',
          offline: true,
        };
        setMessages((prev) => {
          const next = [...prev, errMsg];
          saveMessages(next, user?.email);
          return next;
        });
        setIsOffline(true);
      } finally {
        setTyping(false);
        window.setTimeout(() => textareaRef.current?.focus(), 0);
      }
    },
    [messages, typing, user?.email]
  );

  const onInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const el = event.currentTarget;
    setInput(el.value);
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 144)}px`;
  };

  const onKey = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void send(input);
    }
  };

  const reset = () => {
    if (typing) return;
    clearMessages(user?.email);
    setMessages(INITIAL_MESSAGES);
    setInput('');
    setIsOffline(false);
    resetTextareaHeight();
    window.setTimeout(() => textareaRef.current?.focus(), 0);
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="relative flex min-h-0 flex-1 overflow-hidden rounded-[22px] border border-border bg-surface shadow-[var(--shadow-card)]">
        <div
          className={cn(
            'grid min-h-0 w-full',
            showInsights
              ? 'xl:grid-cols-[minmax(0,1fr)_304px]'
              : 'grid-cols-1'
          )}
        >
          {/* ── Chat column ── */}
          <section className="flex min-h-0 min-w-0 flex-col">
            {/* Header */}
            <header className="flex h-[64px] shrink-0 items-center gap-3 border-b border-border bg-surface/95 px-4 backdrop-blur-xl sm:px-5">
              <div className="relative">
                <div className="bg-grad grid h-10 w-10 place-items-center rounded-2xl text-white shadow-[var(--shadow-glow)]">
                  <Bot className="h-[18px] w-[18px]" />
                </div>
                <span
                  className={cn(
                    'absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-surface',
                    isOffline ? 'bg-rose' : 'bg-brand'
                  )}
                />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="truncate text-[15px] font-black tracking-[-0.025em]">
                    PrepVerse Mentor
                  </h1>
                  <Badge tone="brand">Gemini AI</Badge>
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-muted">
                  <span
                    className={cn(
                      'h-1.5 w-1.5 rounded-full',
                      isOffline ? 'bg-rose' : 'bg-brand'
                    )}
                  />
                  <span className="truncate">
                    {isOffline
                      ? 'Connection unavailable'
                      : `${messages.length - 1} message${messages.length !== 2 ? 's' : ''} in this session`}
                  </span>
                </div>
              </div>

              <div className="ml-auto flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => navigate('study-plan')}
                  className="hidden h-9 items-center gap-2 rounded-xl border border-border bg-surface-2 px-3 text-[12px] font-bold text-fg-2 transition-colors hover:border-brand/40 hover:text-fg sm:flex"
                >
                  <CalendarCheck className="h-4 w-4 text-brand" />
                  Study plan
                </button>

                <button
                  type="button"
                  onClick={reset}
                  disabled={typing}
                  title="Clear conversation"
                  className="grid h-9 w-9 place-items-center rounded-xl border border-border bg-surface-2 text-muted transition-colors hover:border-rose/40 hover:text-rose disabled:pointer-events-none disabled:opacity-40"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setShowInsights((v) => !v)}
                  title={showInsights ? 'Hide context panel' : 'Show context panel'}
                  className="hidden h-9 w-9 place-items-center rounded-xl border border-border bg-surface-2 text-muted transition-colors hover:border-border-2 hover:text-fg xl:grid"
                >
                  {showInsights ? (
                    <PanelRightClose className="h-4 w-4" />
                  ) : (
                    <PanelRightOpen className="h-4 w-4" />
                  )}
                </button>
              </div>
            </header>

            {/* Messages — only this div scrolls */}
            <div
              ref={scrollRef}
              className="custom-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 50% 0%, color-mix(in srgb, var(--t) 7%, transparent), transparent 42%)',
              }}
            >
              <div className="mx-auto flex min-h-full w-full max-w-[940px] flex-col px-4 py-6 sm:px-6 lg:px-8">
                <div className="mb-6 flex justify-center">
                  <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2/80 px-3 py-1.5 text-[11px] font-semibold text-muted backdrop-blur">
                    <Sparkles className="h-3.5 w-3.5 text-brand" />
                    Chat is saved for this session · Reset ↺ to clear
                  </div>
                </div>

                {isOffline && (
                  <div className="mb-5 flex items-start gap-3 rounded-2xl border border-amber/30 bg-amber/10 px-4 py-3 text-[12.5px] leading-5 text-amber">
                    <WifiOff className="mt-0.5 h-4 w-4 shrink-0" />
                    <div>
                      <div className="font-bold">AI Mentor is currently offline</div>
                      <p className="mt-0.5 opacity-90">
                        Check backend container, GEMINI_API_KEY and model configuration.
                      </p>
                    </div>
                  </div>
                )}

                <div className="space-y-6">
                  {messages.map((message) => {
                    const mine = message.role === 'user';
                    return (
                      <div
                        key={message.id}
                        className={cn(
                          'flex items-start gap-3',
                          mine && 'flex-row-reverse'
                        )}
                      >
                        {mine ? (
                          <Avatar
                            name={user?.name || 'You'}
                            src={user?.avatarUrl}
                            size={34}
                            className="mt-5 shrink-0"
                          />
                        ) : (
                          <div className="bg-grad mt-5 grid h-[34px] w-[34px] shrink-0 place-items-center rounded-xl text-white shadow-[var(--shadow-glow)]">
                            <Sparkles className="h-4 w-4" />
                          </div>
                        )}

                        <div
                          className={cn(
                            'min-w-0',
                            mine
                              ? 'max-w-[78%] sm:max-w-[70%]'
                              : 'max-w-[88%] sm:max-w-[82%]'
                          )}
                        >
                          <div
                            className={cn(
                              'mb-1.5 flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.09em] text-muted',
                              mine && 'justify-end'
                            )}
                          >
                            <span>{mine ? 'You' : 'PrepVerse Mentor'}</span>
                            {!mine && (
                              <span className="h-1 w-1 rounded-full bg-brand" />
                            )}
                            <span className="font-medium normal-case tracking-normal">
                              Now
                            </span>
                          </div>

                          <div
                            className={cn(
                              'whitespace-pre-wrap break-words px-4 py-3.5 text-[13.5px] leading-6 sm:px-5',
                              mine
                                ? 'bg-grad rounded-[20px] rounded-tr-md text-white shadow-[var(--shadow-glow)]'
                                : message.offline
                                  ? 'rounded-[20px] rounded-tl-md border border-amber/30 bg-amber/10 text-amber'
                                  : 'rounded-[20px] rounded-tl-md border border-border bg-surface-2 text-fg-2 shadow-sm'
                            )}
                          >
                            {message.text}
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {typing && (
                    <div className="flex items-start gap-3">
                      <div className="bg-grad mt-5 grid h-[34px] w-[34px] shrink-0 place-items-center rounded-xl text-white shadow-[var(--shadow-glow)]">
                        <Sparkles className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.09em] text-muted">
                          PrepVerse Mentor
                        </div>
                        <div className="flex items-center gap-2 rounded-[20px] rounded-tl-md border border-border bg-surface-2 px-4 py-3.5">
                          <span className="h-2 w-2 animate-pulse rounded-full bg-brand" />
                          <span className="h-2 w-2 animate-pulse rounded-full bg-brand-2 [animation-delay:150ms]" />
                          <span className="h-2 w-2 animate-pulse rounded-full bg-brand [animation-delay:300ms]" />
                          <span className="ml-1 text-[12px] font-medium text-muted">
                            Analysing your context
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="min-h-5 flex-1" />
              </div>
            </div>

            {/* Composer */}
            <footer className="shrink-0 border-t border-border bg-surface/95 px-3 pb-3 pt-3 backdrop-blur-xl sm:px-5 sm:pb-4">
              <div className="mx-auto w-full max-w-[940px]">
                <div className="custom-scrollbar mb-2.5 flex gap-2 overflow-x-auto pb-1">
                  {QUICK_PROMPTS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => void send(item.prompt)}
                      disabled={typing}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-surface-2 px-3 py-1.5 text-[11.5px] font-semibold text-fg-2 transition-colors hover:border-brand/40 hover:bg-brand/10 hover:text-fg disabled:pointer-events-none disabled:opacity-40"
                    >
                      <Zap className="h-3 w-3 text-brand" />
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="rounded-[22px] border border-border bg-surface-2 p-2 shadow-[0_14px_45px_-25px_rgba(0,0,0,.65)] transition-colors focus-within:border-brand/60 focus-within:shadow-[var(--shadow-glow)]">
                  <div className="flex items-end gap-2">
                    <textarea
                      ref={textareaRef}
                      value={input}
                      onChange={onInput}
                      onKeyDown={onKey}
                      rows={1}
                      placeholder="Ask about DSA, mocks, interviews or your study plan..."
                      className="custom-scrollbar min-h-[44px] max-h-36 flex-1 resize-none bg-transparent px-3 py-3 text-[13.5px] leading-5 text-fg outline-none placeholder:text-muted"
                    />
                    <button
                      type="button"
                      onClick={() => void send(input)}
                      disabled={!input.trim() || typing}
                      aria-label="Send message"
                      className="bg-grad grid h-10 w-10 shrink-0 place-items-center rounded-2xl text-white shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:brightness-110 disabled:pointer-events-none disabled:translate-y-0 disabled:opacity-40"
                    >
                      {typing ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-between px-1 text-[10.5px] text-muted">
                  <span>Enter to send · Shift + Enter for a new line</span>
                  <span className="hidden sm:inline">
                    AI responses can contain mistakes
                  </span>
                </div>
              </div>
            </footer>
          </section>

          {/* ── Context sidebar ── */}
          {showInsights && (
            <aside className="custom-scrollbar hidden min-h-0 flex-col overflow-y-auto border-l border-border bg-surface-2/65 xl:flex">
              <div className="border-b border-border px-5 py-[18px]">
                <div className="text-[13px] font-black tracking-[-0.02em]">
                  Mentor context
                </div>
                <p className="mt-1 text-[11.5px] leading-5 text-muted">
                  Live preparation signals used to personalise replies.
                </p>
              </div>

              <div className="space-y-4 p-4">
                <div className="hairline rounded-2xl p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.1em] text-brand">
                        Amazon readiness
                      </div>
                      <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em] text-grad">
                        74%
                      </div>
                    </div>
                    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-brand/15 text-brand">
                      <TrendingUp className="h-5 w-5" />
                    </div>
                  </div>
                  <Progress value={74} className="mt-4" />
                  <div className="mono mt-2 flex justify-between text-[10.5px] text-muted">
                    <span>47 days left</span>
                    <span>Target 85%</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-surface p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <div className="text-[13px] font-black">Weak topics</div>
                      <p className="mt-0.5 text-[10.5px] text-muted">
                        Based on recent accuracy
                      </p>
                    </div>
                    <Target className="h-4 w-4 text-rose" />
                  </div>
                  <div className="space-y-4">
                    {WEAK_TOPICS.map((topic) => (
                      <div key={topic.name}>
                        <div className="mb-1.5 flex items-center justify-between gap-3">
                          <span className="truncate text-[11.5px] font-bold">
                            {topic.name}
                          </span>
                          <span className="mono text-[10.5px] font-bold text-rose">
                            {topic.value}%
                          </span>
                        </div>
                        <Progress value={topic.value} weak />
                        <div className="mt-1.5 text-[10px] text-muted">
                          {topic.note}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-surface p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <div className="text-[13px] font-black">Recommended next</div>
                      <p className="mt-0.5 text-[10.5px] text-muted">
                        Highest readiness impact
                      </p>
                    </div>
                    <Lightbulb className="h-4 w-4 text-amber" />
                  </div>
                  <div className="space-y-2">
                    {RECOMMENDED.map((item, index) => (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => navigate('dsa')}
                        className="group flex w-full items-center gap-3 rounded-xl border border-border bg-surface-2 px-3 py-2.5 text-left transition-colors hover:border-brand/40"
                      >
                        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand">
                          <Code2 className="h-3.5 w-3.5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[11.5px] font-bold">
                            {item.title}
                          </div>
                          <div className="mt-0.5 text-[10px] text-muted">
                            {item.meta}
                          </div>
                        </div>
                        <span className="mono text-[10px] font-bold text-muted transition-colors group-hover:text-brand">
                          0{index + 1}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-brand/25 bg-brand/10 p-4">
                  <div className="flex items-start gap-3">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand text-white">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-[12px] font-black">Predicted gain</div>
                      <p className="mt-1 text-[10.5px] leading-5 text-fg-2">
                        Complete two focused sessions and one timed mock for an estimated
                        <span className="font-bold text-brand"> +9% readiness</span>.
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  variant="secondary"
                  className="w-full"
                  onClick={() => navigate('study-plan')}
                >
                  <CalendarCheck className="h-4 w-4" />
                  Open full study plan
                </Button>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIMentorPage;