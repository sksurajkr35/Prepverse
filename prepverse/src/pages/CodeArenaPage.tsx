import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Cpu,
  Database,
  FileCode2,
  Lightbulb,
  Play,
  RotateCcw,
  Send,
  Terminal,
  XCircle,
} from 'lucide-react';

import { useApp } from '../context/AppContext';
import {
  Badge,
  Button,
  Card,
  Difficulty,
  Label,
  PageHeader,
  Progress,
  cn,
} from '../components/ui';

type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';
type Verdict = 'idle' | 'running' | 'accepted' | 'wrong';

const STARTER_CODE = `class Solution {
  public boolean canFinish(int n, int[][] prerequisites) {
    List<Integer>[] graph = new ArrayList[n];
    int[] indegree = new int[n];

    for (int i = 0; i < n; i++) graph[i] = new ArrayList<>();

    for (int[] edge : prerequisites) {
      graph[edge[1]].add(edge[0]);
      indegree[edge[0]]++;
    }

    Queue<Integer> q = new ArrayDeque<>();
    for (int i = 0; i < n; i++) {
      if (indegree[i] == 0) q.offer(i);
    }

    int seen = 0;
    while (!q.isEmpty()) {
      int node = q.poll();
      seen++;

      for (int next : graph[node]) {
        indegree[next]--;
        if (indegree[next] == 0) q.offer(next);
      }
    }

    return seen == n;
  }
}`;

const languages = ['Java', 'Python', 'C++', 'JavaScript', 'Go', 'C'] as const;

const testCases = [
  {
    name: 'Case 1',
    input: 'numCourses = 2, prerequisites = [[1,0]]',
    output: 'true',
    status: 'passed',
  },
  {
    name: 'Case 2',
    input: 'numCourses = 2, prerequisites = [[1,0],[0,1]]',
    output: 'false',
    status: 'passed',
  },
  {
    name: 'Case 3',
    input: 'numCourses = 5, prerequisites = [[1,4],[2,4],[3,1],[3,2]]',
    output: 'true',
    status: 'passed',
  },
];

const normalizeDifficulty = (value: unknown): DifficultyLevel => {
  if (value === 'Easy' || value === 'Medium' || value === 'Hard') return value;
  return 'Medium';
};

export const CodeArenaPage: React.FC = () => {
  const { currentProblem, markProblemSolved, navigate } = useApp();

  const problem = currentProblem as any;

  const title = problem?.title || '207. Course Schedule';
  const company = problem?.company || problem?.companies?.[0] || 'Amazon';
  const topic = problem?.topic || problem?.category || problem?.tags?.[0] || 'Graphs';
  const difficulty = normalizeDifficulty(problem?.difficulty);
  const acceptance = problem?.acceptanceRate || 38;

  const problemId = problem?.id || 'course-schedule';
  const [language, setLanguage] = useState<(typeof languages)[number]>('Java');
  const [code, setCode] = useState(STARTER_CODE);
  const [activeTab, setActiveTab] = useState<'description' | 'editorial' | 'submissions'>('description');
  const [verdict, setVerdict] = useState<Verdict>('idle');
  const [showLanguages, setShowLanguages] = useState(false);

  const lines = useMemo(() => code.split('\n'), [code]);

  const runCode = (submit = false) => {
    setVerdict('running');

    window.setTimeout(() => {
      setVerdict('accepted');

      if (submit) {
        markProblemSolved(problemId, code, language);
      }
    }, 720);
  };

  const resetCode = () => {
    setCode(STARTER_CODE);
    setVerdict('idle');
  };

  return (
    <div className="space-y-5">
      <PageHeader
        crumb="Practice / Code Arena"
        title={
          <>
            Solve in the <span className="text-grad">real judge</span> flow
          </>
        }
        sub="Split-pane editor, hidden tests, runtime, memory and a verdict flow that feels like an actual online assessment."
        actions={
          <>
            <Button variant="secondary" onClick={() => navigate('dsa')}>
              Problem list
            </Button>
            <Button onClick={() => runCode(true)}>
              <Send className="h-4 w-4" />
              Submit
            </Button>
          </>
        }
      />

      <div className="grid overflow-hidden rounded-[24px] border border-border bg-bg-2 shadow-[0_48px_96px_-48px_rgba(0,0,0,.85)] xl:grid-cols-[400px_1fr]">
        {/* Problem panel */}
        <aside className="border-b border-border bg-surface xl:border-b-0 xl:border-r">
          <div className="flex border-b border-border px-4">
            {[
              { id: 'description', label: 'Description' },
              { id: 'editorial', label: 'Editorial' },
              { id: 'submissions', label: 'Submissions' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={cn(
                  'border-b-2 px-3 py-3 text-[12.5px] font-bold transition-colors',
                  activeTab === tab.id
                    ? 'border-brand text-fg'
                    : 'border-transparent text-muted hover:text-fg'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'description' && (
            <div className="custom-scrollbar max-h-[720px] overflow-y-auto p-5">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Difficulty level={difficulty} />
                <Badge tone="violet">{company}</Badge>
                <Badge tone="brand">{topic}</Badge>
                <span className="mono ml-auto text-[11px] font-semibold text-muted">{acceptance}% acc</span>
              </div>

              <h2 className="text-xl font-black tracking-[-0.035em]">{title}</h2>

              <p className="mt-4 text-[13.5px] leading-7 text-fg-2">
                There are <span className="mono text-fg">numCourses</span> courses labelled from{' '}
                <span className="mono text-fg">0</span> to{' '}
                <span className="mono text-fg">numCourses - 1</span>. You are given prerequisites where each pair{' '}
                <span className="mono text-fg">[a, b]</span> means you must finish course{' '}
                <span className="mono text-fg">b</span> before course{' '}
                <span className="mono text-fg">a</span>.
              </p>

              <p className="mt-3 text-[13.5px] leading-7 text-fg-2">
                Return <span className="font-bold text-fg">true</span> if it is possible to finish all courses. Otherwise,
                return <span className="font-bold text-fg">false</span>.
              </p>

              <Label className="mt-6">Example 1</Label>
              <div className="mt-2 rounded-2xl border border-border bg-surface-2 p-4 font-mono text-[12px] leading-6 text-fg-2">
                <div><span className="font-bold text-fg">Input:</span> numCourses = 2, prerequisites = [[1,0]]</div>
                <div><span className="font-bold text-fg">Output:</span> true</div>
                <div><span className="font-bold text-fg">Explanation:</span> Take course 0, then course 1.</div>
              </div>

              <Label className="mt-5">Example 2</Label>
              <div className="mt-2 rounded-2xl border border-border bg-surface-2 p-4 font-mono text-[12px] leading-6 text-fg-2">
                <div><span className="font-bold text-fg">Input:</span> numCourses = 2, prerequisites = [[1,0],[0,1]]</div>
                <div><span className="font-bold text-fg">Output:</span> false</div>
              </div>

              <Label className="mt-5">Constraints</Label>
              <div className="mt-2 rounded-2xl border border-border bg-surface-2 p-4 font-mono text-[12px] leading-6 text-fg-2">
                <div>1 ≤ numCourses ≤ 2000</div>
                <div>0 ≤ prerequisites.length ≤ 5000</div>
                <div>All prerequisite pairs are unique.</div>
              </div>

              <div className="mt-5 rounded-2xl border border-brand/25 bg-brand/10 p-4">
                <div className="flex items-center gap-2 text-[13px] font-bold text-brand">
                  <Lightbulb className="h-4 w-4" />
                  Pattern hint
                </div>
                <p className="mt-2 text-[12.5px] leading-6 text-fg-2">
                  Think of courses as nodes and prerequisites as directed edges. If a cycle exists, at least one course can never
                  be unlocked.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'editorial' && (
            <div className="p-5">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/15 text-brand">
                <BookOpen className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-black tracking-[-0.035em]">Kahn&apos;s algorithm</h2>
              <p className="mt-3 text-[13.5px] leading-7 text-fg-2">
                Build the graph from prerequisite pairs. Push all nodes with zero indegree into a queue. Repeatedly pop a node,
                reduce indegrees of its neighbours, and count how many courses become available.
              </p>

              <div className="mt-5 space-y-3">
                {[
                  ['Time', 'O(V + E)'],
                  ['Space', 'O(V + E)'],
                  ['Common trap', 'Building edges in the reverse direction'],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between rounded-2xl border border-border bg-surface-2 p-3 text-[12.5px]">
                    <span className="font-semibold text-muted">{label}</span>
                    <span className="mono font-bold text-fg">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'submissions' && (
            <div className="p-5">
              <h2 className="text-xl font-black tracking-[-0.035em]">Recent submissions</h2>
              <div className="mt-4 space-y-3">
                {[
                  ['Accepted', 'Java', '7 ms', '44.2 MB'],
                  ['Wrong Answer', 'Python', '42 ms', '17 / 24'],
                  ['Runtime Error', 'C++', '0 ms', 'Case 2'],
                ].map(([status, lang, runtime, note]) => (
                  <div key={`${status}-${lang}`} className="rounded-2xl border border-border bg-surface-2 p-4">
                    <div className="flex items-center gap-2">
                      {status === 'Accepted' ? (
                        <CheckCircle2 className="h-4 w-4 text-brand" />
                      ) : (
                        <XCircle className="h-4 w-4 text-rose" />
                      )}
                      <span className={cn('text-[13px] font-bold', status === 'Accepted' ? 'text-brand' : 'text-rose')}>
                        {status}
                      </span>
                      <span className="mono ml-auto text-[11px] text-muted">{lang}</span>
                    </div>
                    <div className="mt-2 flex gap-3 text-[12px] text-muted">
                      <span>{runtime}</span>
                      <span>{note}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>

        {/* Editor panel */}
        <main className="min-w-0 bg-bg">
          <div className="flex flex-wrap items-center gap-2 border-b border-border bg-surface px-4 py-3">
            <div className="relative">
              <button
                onClick={() => setShowLanguages((v) => !v)}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-2 px-3 py-2 text-[12px] font-bold text-fg transition-colors hover:border-border-2"
              >
                {language}
                <ChevronDown className="h-3.5 w-3.5 text-muted" />
              </button>

              {showLanguages && (
                <div className="absolute left-0 top-11 z-20 w-40 overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-card)]">
                  {languages.map((item) => (
                    <button
                      key={item}
                      onClick={() => {
                        setLanguage(item);
                        setShowLanguages(false);
                      }}
                      className={cn(
                        'block w-full px-3 py-2 text-left text-[12.5px] font-semibold hover:bg-surface-2',
                        item === language ? 'text-brand' : 'text-fg-2'
                      )}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Badge>Auto-save on</Badge>
            <Badge tone="violet">Hidden tests enabled</Badge>

            <div className="ml-auto flex gap-2">
              <Button variant="secondary" size="sm" onClick={resetCode}>
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </Button>
              <Button variant="secondary" size="sm" onClick={() => runCode(false)}>
                <Play className="h-3.5 w-3.5 fill-current" />
                Run
              </Button>
              <Button size="sm" onClick={() => runCode(true)}>
                <Send className="h-3.5 w-3.5" />
                Submit
              </Button>
            </div>
          </div>

          <div className="grid min-h-[560px] grid-cols-[48px_1fr] font-mono text-[12.5px] leading-7">
            <div className="select-none border-r border-border bg-surface px-3 py-4 text-right text-muted">
              {lines.map((_, index) => (
                <div key={index} className={index === 5 ? 'text-brand' : ''}>
                  {index + 1}
                </div>
              ))}
            </div>

            <textarea
              value={code}
              onChange={(event) => setCode(event.target.value)}
              spellCheck={false}
              className="min-h-[560px] w-full resize-none bg-bg px-4 py-4 font-mono text-[12.5px] leading-7 text-fg-2 outline-none selection:bg-brand/30"
            />
          </div>

          <div className="border-t border-border bg-surface p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {testCases.map((testCase) => (
                <span
                  key={testCase.name}
                  className="inline-flex items-center gap-2 rounded-xl border border-brand/25 bg-brand/10 px-3 py-1.5 text-[11.5px] font-bold text-fg"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  {testCase.name}
                </span>
              ))}
              <span className="inline-flex items-center rounded-xl border border-border bg-surface-2 px-3 py-1.5 text-[11.5px] font-bold text-muted">
                +21 hidden
              </span>
            </div>

            {verdict === 'idle' && (
              <div className="rounded-2xl border border-border bg-surface-2 p-4 text-[13px] text-fg-2">
                Run the code to see sample test output, then submit for hidden tests.
              </div>
            )}

            {verdict === 'running' && (
              <div className="rounded-2xl border border-amber/25 bg-amber/10 p-4">
                <div className="flex items-center gap-2 text-[13px] font-bold text-amber">
                  <Terminal className="h-4 w-4" />
                  Judging...
                </div>
                <Progress value={64} className="mt-3" />
              </div>
            )}

            {verdict === 'accepted' && (
              <div className="grid gap-3 rounded-2xl border border-brand/30 bg-brand/10 p-4 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <div className="flex items-center gap-2 text-[15px] font-black text-brand">
                    <CheckCircle2 className="h-5 w-5" />
                    Accepted
                  </div>
                  <div className="mt-1 text-[12.5px] text-fg-2">24 / 24 test cases passed. You earned 1,250 points.</div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-border bg-surface px-3 py-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-muted">
                      <Clock3 className="h-3.5 w-3.5" />
                      Runtime
                    </div>
                    <div className="mono mt-1 text-[13px] font-bold text-fg">7 ms</div>
                  </div>
                  <div className="rounded-xl border border-border bg-surface px-3 py-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-muted">
                      <Database className="h-3.5 w-3.5" />
                      Memory
                    </div>
                    <div className="mono mt-1 text-[13px] font-bold text-fg">44.2 MB</div>
                  </div>
                  <div className="rounded-xl border border-border bg-surface px-3 py-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-muted">
                      <Cpu className="h-3.5 w-3.5" />
                      Beats
                    </div>
                    <div className="mono mt-1 text-[13px] font-bold text-brand">91%</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <Card className="flex items-start gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-brand/15 text-brand">
            <FileCode2 className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[13.5px] font-bold">11 languages</div>
            <p className="mt-1 text-[12px] text-muted">Same verdict flow across Java, C++, Python, JS and more.</p>
          </div>
        </Card>

        <Card className="flex items-start gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-2/15 text-brand-2">
            <Terminal className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[13.5px] font-bold">Hidden test cases</div>
            <p className="mt-1 text-[12px] text-muted">Sample passes do not guarantee accepted, just like a real OA.</p>
          </div>
        </Card>

        <Card className="flex items-start gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-amber/15 text-amber">
            <Lightbulb className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[13.5px] font-bold">Pattern-first hints</div>
            <p className="mt-1 text-[12px] text-muted">Hints teach the pattern without spoiling the full solution.</p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default CodeArenaPage;