import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Calculator,
  CheckCircle2,
  Clock3,
  ListChecks,
  PieChart,
  Play,
  RotateCcw,
  Target,
  Timer,
  XCircle,
} from 'lucide-react';

import {
  Badge,
  Button,
  Card,
  Label,
  PageHeader,
  Progress,
  cn,
} from '../components/ui';

const sections = [
  {
    id: 'quant',
    title: 'Quantitative',
    score: 76,
    questions: 42,
    icon: Calculator,
    tone: 'brand',
  },
  {
    id: 'logical',
    title: 'Logical Reasoning',
    score: 68,
    questions: 36,
    icon: ListChecks,
    tone: 'violet',
  },
  {
    id: 'verbal',
    title: 'Verbal Ability',
    score: 72,
    questions: 28,
    icon: BarChart3,
    tone: 'brand',
  },
  {
    id: 'di',
    title: 'Data Interpretation',
    score: 59,
    questions: 24,
    icon: PieChart,
    tone: 'amber',
  },
];

const questions = [
  {
    tag: 'Profit & Loss',
    difficulty: 'Medium',
    prompt:
      'A shopkeeper sells an article at 20% profit. If the cost price increases by 10% and the selling price remains the same, what is the new profit percentage?',
    options: ['8.09%', '9.09%', '10%', '12%'],
    answer: 1,
    explanation:
      'Assume CP = 100, SP = 120. New CP = 110. Profit = 10. Profit percentage = 10/110 × 100 = 9.09%.',
  },
  {
    tag: 'Time & Work',
    difficulty: 'Medium',
    prompt:
      'A can complete a work in 12 days and B can complete it in 18 days. How many days will they take working together?',
    options: ['6.8 days', '7.2 days', '7.5 days', '8 days'],
    answer: 1,
    explanation:
      'A one-day work = 1/12, B one-day work = 1/18. Together = 5/36. Required days = 36/5 = 7.2.',
  },
  {
    tag: 'Number System',
    difficulty: 'Easy',
    prompt: 'What is the remainder when 7^103 is divided by 6?',
    options: ['0', '1', '3', '5'],
    answer: 1,
    explanation:
      '7 is congruent to 1 mod 6. Therefore 7^103 is also congruent to 1 mod 6.',
  },
];

export const AptitudePage: React.FC = () => {
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const question = questions[currentQuestion];

  const active = useMemo(
    () => sections.find((section) => section.id === activeSection) || sections[0],
    [activeSection]
  );

  const isCorrect = submitted && selected === question.answer;

  const nextQuestion = () => {
    setSelected(null);
    setSubmitted(false);
    setCurrentQuestion((value) => (value + 1) % questions.length);
  };

  const resetQuestion = () => {
    setSelected(null);
    setSubmitted(false);
  };

  return (
    <div className="space-y-5">
      <PageHeader
        crumb="Practice / Aptitude"
        title={
          <>
            Aptitude drills with <span className="text-grad">placement timing</span>
          </>
        }
        sub="Practice quant, reasoning, verbal and DI in the same pressure format used by campus screening rounds."
        actions={
          <>
            <Button variant="secondary">
              <Clock3 className="h-4 w-4" />
              18 min left
            </Button>
            <Button>
              <Play className="h-4 w-4 fill-current" />
              Start timed set
            </Button>
          </>
        }
      />

      <div className="grid gap-3 md:grid-cols-4">
        <Card>
          <Label>Overall aptitude</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em] text-grad">71%</div>
          <div className="mt-2 text-[12px] text-muted">+5 this week</div>
        </Card>

        <Card>
          <Label>Questions solved</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em]">100+</div>
          <div className="mt-2 text-[12px] text-muted">Across 4 sections</div>
        </Card>

        <Card>
          <Label>Accuracy</Label>
          <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em]">68%</div>
          <div className="mt-2 text-[12px] text-rose">Needs timed practice</div>
        </Card>

        <Card glow>
          <Label className="text-brand">Next cut-off</Label>
          <div className="mt-2 text-lg font-black tracking-[-0.03em]">TCS NQT</div>
          <div className="mt-2 text-[12px] text-muted">Target: 80 percentile</div>
        </Card>
      </div>

      <div className="grid gap-3 xl:grid-cols-[340px_1fr]">
        <div className="space-y-3">
          {sections.map((section) => {
            const Icon = section.icon;
            const activeCard = activeSection === section.id;

            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={cn(
                  'w-full rounded-2xl border p-4 text-left transition-colors',
                  activeCard
                    ? 'border-brand/40 bg-brand/10 shadow-[var(--shadow-glow)]'
                    : 'border-border bg-surface hover:border-border-2'
                )}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      'grid h-11 w-11 place-items-center rounded-2xl',
                      section.tone === 'amber'
                        ? 'bg-amber/15 text-amber'
                        : section.tone === 'violet'
                          ? 'bg-brand-2/15 text-brand-2'
                          : 'bg-brand/15 text-brand'
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="text-[14px] font-black tracking-[-0.02em]">{section.title}</div>
                    <div className="mt-1 text-[12px] text-muted">{section.questions} questions</div>
                  </div>

                  <div className="mono text-[13px] font-bold text-fg">{section.score}%</div>
                </div>

                <Progress value={section.score} weak={section.score < 62} className="mt-4" />
              </button>
            );
          })}
        </div>

        <Card className="overflow-hidden p-0">
          <div className="border-b border-border bg-surface-2 p-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="brand">{active.title}</Badge>
              <Badge tone={question.difficulty === 'Easy' ? 'brand' : 'amber'}>{question.difficulty}</Badge>
              <Badge>Question {currentQuestion + 1} / {questions.length}</Badge>
              <div className="ml-auto flex items-center gap-2 text-[12px] font-bold text-amber">
                <Timer className="h-4 w-4" />
                01:24
              </div>
            </div>

            <h2 className="mt-4 text-xl font-black leading-snug tracking-[-0.035em]">
              {question.prompt}
            </h2>
          </div>

          <div className="p-5">
            <div className="grid gap-3">
              {question.options.map((option, index) => {
                const chosen = selected === index;
                const correct = submitted && index === question.answer;
                const wrong = submitted && chosen && index !== question.answer;

                return (
                  <button
                    key={option}
                    onClick={() => {
                      if (!submitted) setSelected(index);
                    }}
                    className={cn(
                      'flex items-center gap-3 rounded-2xl border p-4 text-left transition-colors',
                      chosen && !submitted && 'border-brand bg-brand/10',
                      correct && 'border-brand bg-brand/10',
                      wrong && 'border-rose bg-rose/10',
                      !chosen && !correct && !wrong && 'border-border bg-surface-2 hover:border-border-2'
                    )}
                  >
                    <span
                      className={cn(
                        'grid h-8 w-8 shrink-0 place-items-center rounded-xl border text-[12px] font-black',
                        correct
                          ? 'border-brand bg-brand text-white'
                          : wrong
                            ? 'border-rose bg-rose text-white'
                            : chosen
                              ? 'border-brand text-brand'
                              : 'border-border text-muted'
                      )}
                    >
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span className="flex-1 text-[13.5px] font-semibold">{option}</span>

                    {correct && <CheckCircle2 className="h-5 w-5 text-brand" />}
                    {wrong && <XCircle className="h-5 w-5 text-rose" />}
                  </button>
                );
              })}
            </div>

            {submitted && (
              <div
                className={cn(
                  'mt-5 rounded-2xl border p-4',
                  isCorrect ? 'border-brand/30 bg-brand/10' : 'border-rose/30 bg-rose/10'
                )}
              >
                <div className={cn('text-[13.5px] font-black', isCorrect ? 'text-brand' : 'text-rose')}>
                  {isCorrect ? 'Correct answer' : 'Review this concept'}
                </div>
                <p className="mt-2 text-[13px] leading-6 text-fg-2">{question.explanation}</p>
              </div>
            )}

            <div className="mt-5 flex flex-wrap gap-2">
              <Button
                onClick={() => setSubmitted(true)}
                disabled={selected === null || submitted}
              >
                Submit answer
              </Button>
              <Button variant="secondary" onClick={nextQuestion}>
                Next question
              </Button>
              <Button variant="ghost" onClick={resetQuestion}>
                <RotateCcw className="h-4 w-4" />
                Reset
              </Button>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <Card className="flex items-start gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/15 text-brand">
            <Target className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[13.5px] font-bold">Cut-off focused</div>
            <p className="mt-1 text-[12px] text-muted">Practice sets are built around company-style minimum section scores.</p>
          </div>
        </Card>

        <Card className="flex items-start gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-2/15 text-brand-2">
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[13.5px] font-bold">Topic-wise repair</div>
            <p className="mt-1 text-[12px] text-muted">DI and time-work are currently your highest impact practice areas.</p>
          </div>
        </Card>

        <Card className="flex items-start gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-amber/15 text-amber">
            <Clock3 className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[13.5px] font-bold">Timed rhythm</div>
            <p className="mt-1 text-[12px] text-muted">Target 75 seconds per question before attempting the next mock.</p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AptitudePage;