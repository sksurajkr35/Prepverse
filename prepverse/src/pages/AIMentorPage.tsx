import React, { useEffect, useRef, useState } from 'react';
import {
  Bot,
  CalendarCheck,
  Code2,
  Lightbulb,
  Loader2,
  Send,
  Sparkles,
  Target,
  TrendingUp,
  WifiOff,
} from 'lucide-react';

import { useApp } from '../context/AppContext';
import { askMentor, ChatMessage } from '../services/aiService';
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
  offline?: boolean;
};

const SUGGESTIONS = [
  'Why do I keep failing graph problems?',
  'Build my plan for the Amazon drive',
  'Review my last mock test',
  "Explain Kahn's algorithm simply",
];

const INITIAL: Message[] = [
  {
    id: 1,
    role: 'mentor',
    text: 'I read your last 14 submissions. You are 0 for 4 on BFS with implicit graphs and your mock accuracy drops after 35 minutes. Want a plan for this week, or should we fix one topic right now?',
  },
];

/** Convert our Message[] to the format the backend expects. */
function toHistory(messages: Message[]): ChatMessage[] {
  return messages
    .filter((message) => !message.offline && message.text.trim().length > 0)
    .map((message) => ({
      role: message.role === 'user' ? 'user' : 'model',
      content: message.text,
    }));
}

export const AIMentorPage: React.FC = () => {
  const { user, navigate } = useApp();
  const [messages, setMessages] = useState<Message[]>(INITIAL);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [isOffline, setIsOffline] = useState(false);

  // Sirf chat box ko scroll karne ke liye (poora page nahi)
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const box = scrollRef.current;
    if (!box) return;
    box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  const resetTextareaHeight = () => {
    const el = textareaRef.current;
    if (el) el.style.height = 'auto';
  };

  const send = async (text: string) => {
    const clean = text.trim();
    if (!clean || typing) return;

    const history = toHistory(messages);
    const userMessage: Message = { id: Date.now(), role: 'user', text: clean };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    resetTextareaHeight();
    setTyping(true);
    setIsOffline(false);

    try {
      const response = await askMentor(clean, history);

      const mentorMessage: Message = {
        id: Date.now() + 1,
        role: 'mentor',
        text: response.reply,
        offline: response.offline,
      };

      setMessages((prev) => [...prev, mentorMessage]);
      setIsOffline(response.offline ?? false);
    } finally {
      setTyping(false);
    }
  };

  const onKey = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void send(input);
    }
  };

  // Auto-resize textarea (max 128px)
  const handleInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(event.target.value);
    const el = textareaRef.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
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
          <Button variant="secondary" onClick={() => navigate('study-plan')}>
            <CalendarCheck className="h-4 w-4" />
            Open study plan
          </Button>
        }
      />

      {isOffline && (
        <Card className="border-amber/30 bg-amber/10">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-amber">
            <WifiOff className="h-4 w-4 shrink-0" />
            Backend offline or GEMINI_API_KEY missing. Run{' '}
            <span className="mono">cd backend &amp;&amp; docker compose up</span> and set GEMINI_API_KEY in
            backend/.env to get real AI replies.
          </div>
        </Card>
      )}

      <div className="grid items-start gap-3 xl:grid-cols-[1fr_320px]">
        {/* Chat card: FIXED height, sirf andar ka messages area scroll hoga */}
        <Card className="flex h-[calc(100vh-190px)] min-h-[520px] max-h-[860px] flex-col overflow-hidden p-0">
          {/* Header (fixed) */}
          <div className="flex shrink-0 items-center gap-3 border-b border-border bg-surface-2 px-5 py-3.5">
            <div className="bg-grad grid h-9 w-9 place-items-center rounded-xl text-white shadow-[var(--shadow-glow)]">
              <Bot className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[14px] font-black tracking-[-0.02em]">PrepVerse Mentor</div>
              <div className="flex items-center gap-1.5 text-[11.5px] text-muted">
                <span className={cn('h-1.5 w-1.5 rounded-full', isOffline ? 'bg-rose' : 'bg-brand')} />
                <span className="truncate">
                  {isOffline ? 'Offline: start backend' : 'Context: 14 submissions, 4 mocks, Amazon track'}
                </span>
              </div>
            </div>
            <Badge tone="brand" className="ml-auto">
              {isOffline ? 'Offline' : 'Gemini AI'}
            </Badge>
          </div>

          {/* Messages (ONLY this part scrolls) */}
          <div
            ref={scrollRef}
            className="custom-scrollbar min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-5 py-5"
          >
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
                      'max-w-[78%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-[13.5px] leading-6',
                      mine
                        ? 'bg-grad rounded-br-md text-white'
                        : message.offline
                          ? 'rounded-bl-md border border-amber/30 bg-amber/10 text-amber'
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
                <div className="bg-grad grid h-7 w-7 shrink-0 place-items-center rounded-[10px] text-white">
                  <Sparkles className="h-3.5 w-3.5" />
                </div>
                <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-border bg-surface-2 px-4 py-3.5">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-brand" />
                  <span className="text-[12.5px] text-muted">Thinking...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input (fixed at bottom of card) */}
          <div className="shrink-0 border-t border-border bg-surface-2 p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {SUGGESTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => void send(item)}
                  disabled={typing}
                  className="rounded-xl border border-border bg-surface px-3 py-1.5 text-[12px] font-semibold text-fg-2 transition-colors hover:border-brand/40 hover:text-fg disabled:opacity-50"
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex items-end gap-2 rounded-2xl border border-border bg-surface p-2 focus-within:border-brand">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={handleInput}
                onKeyDown={onKey}
                rows={1}
                placeholder="Ask about a topic, a mock, or your plan..."
                className="custom-scrollbar max-h-32 min-h-[40px] flex-1 resize-none bg-transparent px-2 py-2 text-[13.5px] text-fg outline-none placeholder:text-muted"
              />
              <Button size="sm" onClick={() => void send(input)} disabled={!input.trim() || typing}>
                {typing ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                Send
              </Button>
            </div>
            <div className="mt-2 text-[11px] text-muted">Enter to send · Shift+Enter for new line.</div>
          </div>
        </Card>

        {/* Right column */}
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
                  type="button"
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