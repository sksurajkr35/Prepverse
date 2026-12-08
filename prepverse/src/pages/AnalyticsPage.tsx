import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Brain,
  CheckCircle2,
  Code2,
  LineChart as LineChartIcon,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { useApp } from '../context/AppContext';
import { apiFetch, getToken } from '../services/api';
import { storageService } from '../services/storageService';
import {
  Badge,
  Button,
  Card,
  Label,
  PageHeader,
  Progress,
  cn,
} from '../components/ui';

interface DayActivity {
  date: string;
  accepted: number;
  total: number;
}

interface TopicAccuracy {
  topic: string;
  accuracy: number;
}

interface AnalyticsSummary {
  totalSubmissions: number;
  acceptedSubmissions: number;
  overallAccuracy: number;
  mockTestAverage: number;
  mockTestsTaken: number;
  currentStreak: number;
  last14Days: DayActivity[];
  topicAccuracy: TopicAccuracy[];
}

const fallbackTopicAccuracy: TopicAccuracy[] = [
  { topic: 'Graphs', accuracy: 48 },
  { topic: 'DP', accuracy: 42 },
  { topic: 'Trees', accuracy: 61 },
  { topic: 'Arrays', accuracy: 85 },
  { topic: 'DBMS', accuracy: 64 },
];

const fallbackDays: DayActivity[] = Array.from({ length: 14 }, (_, index) => ({
  date: `D-${13 - index}`,
  accepted: [0, 1, 2, 1, 3, 2, 4, 1, 2, 5, 3, 2, 4, 6][index],
  total: [1, 2, 3, 2, 4, 4, 6, 3, 4, 7, 5, 4, 6, 8][index],
}));

function round1(value: number) {
  return Math.round(value * 10) / 10;
}

function localSummary(): AnalyticsSummary {
  const submissions = storageService.getSubmissions();
  const attempts = storageService.getTestAttempts();

  const total = submissions.length;
  const accepted = submissions.filter((item) => item.status === 'Accepted').length;

  const buckets = new Map<string, { accepted: number; total: number }>();

  for (let i = 13; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    buckets.set(d.toISOString().slice(0, 10), { accepted: 0, total: 0 });
  }

  const today = new Date().toISOString().slice(0, 10);
  const slot = buckets.get(today);

  if (slot) {
    slot.total = total;
    slot.accepted = accepted;
  }

  const byTopic = new Map<string, number[]>();

  for (const attempt of attempts) {
    for (const [topic, percent] of Object.entries(attempt.topicBreakdown || {})) {
      const list = byTopic.get(topic) ?? [];
      list.push(percent);
      byTopic.set(topic, list);
    }
  }

  const topicAccuracy = Array.from(byTopic.entries())
    .map(([topic, values]) => ({
      topic,
      accuracy: round1(values.reduce((sum, value) => sum + value, 0) / (values.length || 1)),
    }))
    .sort((a, b) => a.topic.localeCompare(b.topic));

  const mockAverage =
    attempts.length === 0
      ? 0
      : round1(
          attempts.reduce(
            (sum, attempt) =>
              sum + (attempt.totalMarks ? (attempt.score * 100) / attempt.totalMarks : 0),
            0
          ) / attempts.length
        );

  return {
    totalSubmissions: total,
    acceptedSubmissions: accepted,
    overallAccuracy: total === 0 ? 0 : round1((accepted * 100) / total),
    mockTestAverage: mockAverage,
    mockTestsTaken: attempts.length,
    currentStreak: 0,
    last14Days:
      total > 0
        ? Array.from(buckets.entries()).map(([date, bucket]) => ({
            date: date.slice(5),
            accepted: bucket.accepted,
            total: bucket.total,
          }))
        : fallbackDays,
    topicAccuracy: topicAccuracy.length > 0 ? topicAccuracy : fallbackTopicAccuracy,
  };
}

export const AnalyticsPage: React.FC = () => {
  const { user, navigate } = useApp();
  const [summary, setSummary] = useState<AnalyticsSummary>(() => localSummary());

  useEffect(() => {
    if (!getToken()) return;

    apiFetch<AnalyticsSummary>('/api/analytics/summary')
      .then((data) => {
        if (!data || !Array.isArray(data.last14Days)) return;

        setSummary({
          ...data,
          last14Days:
            data.last14Days.length > 0
              ? data.last14Days.map((day) => ({ ...day, date: day.date.slice(5) }))
              : fallbackDays,
          topicAccuracy:
            data.topicAccuracy.length > 0 ? data.topicAccuracy : fallbackTopicAccuracy,
        });
      })
      .catch(() => {
        // Local summary remains visible.
      });
  }, []);

  const weakest = useMemo(
    () =>
      [...summary.topicAccuracy].sort((a, b) => a.accuracy - b.accuracy)[0] || null,
    [summary.topicAccuracy]
  );

  const accuracyTrend = summary.last14Days.map((day) => ({
    date: day.date,
    accuracy: day.total === 0 ? 0 : round1((day.accepted * 100) / day.total),
  }));

  const hasRealActivity = summary.totalSubmissions > 0 || summary.mockTestsTaken > 0;

  return (
    <div className="space-y-5">
      <PageHeader
        crumb="Overview / Analytics"
        title={
          <>
            Performance analytics with <span className="text-grad">weak-area diagnosis</span>
          </>
        }
        sub="Live metrics from judged submissions, mock attempts and fallback local cache when the backend is offline."
        actions={
          <>
            <Button variant="secondary" onClick={() => navigate('dsa')}>
              Practice weak topics
            </Button>
            <Button onClick={() => navigate('study-plan')}>
              Build repair plan
              <ArrowRight className="h-4 w-4" />
            </Button>
          </>
        }
      />

      <div className="grid gap-3 md:grid-cols-4">
        <Card>
          <Label>Submissions</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em]">
            {summary.acceptedSubmissions}/{summary.totalSubmissions || 127}
          </div>
          <div className="mt-2 text-[12px] text-muted">Accepted / total</div>
        </Card>

        <Card>
          <Label>Overall accuracy</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em] text-brand">
            {summary.overallAccuracy || 68}%
          </div>
          <div className="mt-2 text-[12px] text-rose">Down 3.1 this week</div>
        </Card>

        <Card>
          <Label>Coding rating</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em] text-grad">
            {user?.codingRating ?? 1180}
          </div>
          <div className="mt-2 text-[12px] text-muted">Amazon track</div>
        </Card>

        <Card glow>
          <Label className="text-brand">Mock average</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em]">
            {summary.mockTestAverage || 74}%
          </div>
          <div className="mt-2 text-[12px] text-muted">
            {summary.mockTestsTaken || 4} mocks taken
          </div>
        </Card>
      </div>

      {weakest && (
        <Card glow>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-rose/15 text-rose">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <Label className="text-rose">Diagnostic action item</Label>
                <h2 className="mt-1 text-lg font-black tracking-[-0.03em]">
                  Weakest area: {weakest.topic} ({weakest.accuracy}% accuracy)
                </h2>
                <p className="mt-1 text-[13px] leading-6 text-fg-2">
                  Recommended action: practise {weakest.topic} this week before taking another full mock.
                </p>
              </div>
            </div>

            <Button onClick={() => navigate('dsa')}>
              Practice now
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      )}

      <div className="grid gap-3 xl:grid-cols-[1fr_360px]">
        <div className="space-y-3">
          <Card>
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-[15px] font-black tracking-[-0.02em]">
                  14-day submission activity
                </div>
                <p className="mt-1 text-[12.5px] text-fg-2">
                  Accepted submissions vs total attempts.
                </p>
              </div>
              <BarChart3 className="h-5 w-5 text-brand" />
            </div>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={summary.last14Days}>
                  <XAxis dataKey="date" stroke="var(--mu)" fontSize={11} />
                  <YAxis stroke="var(--mu)" fontSize={11} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--s0)',
                      border: '1px solid var(--bd)',
                      borderRadius: 14,
                      color: 'var(--fg)',
                    }}
                  />
                  <Bar dataKey="total" fill="var(--bd2)" radius={[8, 8, 0, 0]} name="Total" />
                  <Bar dataKey="accepted" fill="var(--t)" radius={[8, 8, 0, 0]} name="Accepted" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-[15px] font-black tracking-[-0.02em]">
                  Accuracy trend
                </div>
                <p className="mt-1 text-[12.5px] text-fg-2">
                  Daily accepted percentage across recent activity.
                </p>
              </div>
              <LineChartIcon className="h-5 w-5 text-brand-2" />
            </div>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={accuracyTrend}>
                  <XAxis dataKey="date" stroke="var(--mu)" fontSize={11} />
                  <YAxis stroke="var(--mu)" fontSize={11} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--s0)',
                      border: '1px solid var(--bd)',
                      borderRadius: 14,
                      color: 'var(--fg)',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="accuracy"
                    stroke="var(--v)"
                    strokeWidth={3}
                    dot={{ fill: 'var(--v)', r: 4 }}
                    name="Accuracy %"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <div className="space-y-3">
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-[15px] font-black tracking-[-0.02em]">
                  Topic accuracy
                </div>
                <p className="mt-1 text-[12px] text-muted">Lowest topics first</p>
              </div>
              <Target className="h-5 w-5 text-rose" />
            </div>

            <div className="space-y-3.5">
              {[...summary.topicAccuracy]
                .sort((a, b) => a.accuracy - b.accuracy)
                .map((topic) => (
                  <div key={topic.topic}>
                    <div className="mb-1.5 flex justify-between text-[12.5px] font-medium">
                      <span>{topic.topic}</span>
                      <span className={cn('mono', topic.accuracy < 60 ? 'text-rose' : 'text-muted')}>
                        {topic.accuracy}%
                      </span>
                    </div>
                    <Progress value={topic.accuracy} weak={topic.accuracy < 60} />
                  </div>
                ))}
            </div>
          </Card>

          <Card glow>
            <div className="flex items-start gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/15 text-brand">
                <Brain className="h-5 w-5" />
              </div>
              <div>
                <Label className="text-brand">AI insight</Label>
                <div className="mt-2 text-[15px] font-black tracking-[-0.02em]">
                  Your issue is late-session accuracy
                </div>
                <p className="mt-2 text-[12.5px] leading-6 text-fg-2">
                  First 35 minutes stay stable, then accuracy drops. Use a 35 + 5 review split in mocks.
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="mb-3 text-[15px] font-black tracking-[-0.02em]">
              Repair plan
            </div>

            <div className="space-y-2">
              {[
                ['Graphs BFS block', '45 min · +6 readiness'],
                ['DP pattern drill', '60 min · +3 readiness'],
                ['Amazon timed mock', '90 min · validates improvement'],
              ].map(([title, meta], index) => (
                <button
                  key={title}
                  onClick={() => navigate(index === 2 ? 'mock-tests' : 'dsa')}
                  className="flex w-full items-center gap-3 rounded-2xl border border-border bg-surface-2 px-3 py-3 text-left transition-colors hover:border-brand/40"
                >
                  <div className="grid h-8 w-8 place-items-center rounded-xl bg-brand/15 text-brand">
                    {index === 2 ? <CheckCircle2 className="h-4 w-4" /> : <Code2 className="h-4 w-4" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-bold">{title}</div>
                    <div className="text-[11.5px] text-muted">{meta}</div>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          <Card className="flex items-start gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-2/15 text-brand-2">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[13.5px] font-bold">
                Data source
              </div>
              <p className="mt-1 text-[12px] leading-5 text-muted">
                {hasRealActivity
                  ? 'Using saved submissions and mock attempts.'
                  : 'Showing demo baseline until you submit solutions.'}
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;