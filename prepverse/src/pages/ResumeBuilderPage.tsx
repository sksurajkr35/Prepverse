import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  Download,
  FileText,
  GraduationCap,
  Link2,
  Save,
  Sparkles,
} from 'lucide-react';

import { useApp } from '../context/AppContext';
import { Badge, Button, Card, Label, PageHeader, Progress, cn } from '../components/ui';

type Mode = 'score' | 'builder';

type ResumeData = {
  name: string;
  role: string;
  email: string;
  phone: string;
  links: string;
  summary: string;
  skills: string;
  projectTitle: string;
  projectBullets: string;
  education: string;
};

type Check = { title: string; pass: boolean; note: string };
type KeywordGroup = { label: string; words: string[] };
type SectionScore = { label: string; value: number; weak?: boolean };

const DRAFT_KEY = 'prepverse_resume_draft';

const FIELD =
  'w-full rounded-xl border border-border bg-surface-2 px-3 py-2.5 text-[13px] text-fg outline-none transition-colors placeholder:text-muted focus:border-brand';

const TEXTAREA =
  'custom-scrollbar min-h-[94px] w-full resize-none rounded-xl border border-border bg-surface-2 px-3 py-2.5 text-[13px] leading-6 text-fg outline-none transition-colors placeholder:text-muted focus:border-brand';

const CHECKS: Check[] = [
  {
    title: 'Project impact is quantified',
    pass: true,
    note: 'PrepVerse mentions judge service, Docker, backend APIs and measurable modules.',
  },
  {
    title: 'ATS keywords for SDE role',
    pass: true,
    note: 'React, TypeScript, Java, Spring Boot, MySQL and Docker found.',
  },
  {
    title: 'Bullet length under control',
    pass: false,
    note: 'Two bullets may cross 28 words. Keep every bullet crisp and measurable.',
  },
  {
    title: 'Proof links present',
    pass: false,
    note: 'Add GitHub, LinkedIn and deployed project demo links in the header.',
  },
];

const KEYWORD_GROUPS: KeywordGroup[] = [
  { label: 'Frontend', words: ['React', 'TypeScript', 'Tailwind', 'Vite'] },
  { label: 'Backend', words: ['Java', 'Spring Boot', 'REST API', 'JWT'] },
  { label: 'Database', words: ['MySQL', 'Indexing', 'Schema Design'] },
  { label: 'DevOps', words: ['Docker', 'Nginx', 'Git'] },
];

const SECTION_SCORES: SectionScore[] = [
  { label: 'Projects', value: 86 },
  { label: 'Skills', value: 78 },
  { label: 'Experience', value: 52, weak: true },
  { label: 'Education', value: 82 },
];

const DEFAULT_DATA: ResumeData = {
  name: 'Suraj R',
  role: 'SDE Intern · Full-stack Developer',
  email: 'suraj@example.com',
  phone: '+91 98765 43210',
  links: 'github.com/sksurajkr35 | linkedin.com/in/suraj | prepverse.app',
  summary:
    'Computer Science student building PrepVerse, a placement preparation platform with a real code judge, Spring Boot APIs, MySQL storage and Docker deployment.',
  skills: 'React, TypeScript, Tailwind CSS, Java, Spring Boot, REST APIs, MySQL, Docker, Git, DSA, DBMS, OS',
  projectTitle: 'PrepVerse — Placement Preparation OS',
  projectBullets:
    'Built a Vite + React + TypeScript frontend with a dark-first design system and 17 placement prep modules.\nDeveloped backend APIs for authentication, progress tracking and submissions using Java, Spring Boot and MySQL.\nContainerised frontend, backend and database with Docker Compose for one-command demo setup.',
  education: 'B.Tech in Computer Science Engineering\nFinal-year student · Target role: SDE Intern',
};

function loadDraft(base: ResumeData): ResumeData {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) return { ...base, ...(JSON.parse(raw) as Partial<ResumeData>) };
  } catch {
    // Ignore broken draft.
  }
  return base;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function linesToHtml(value: string): string {
  return escapeHtml(value).replaceAll('\n', '<br />');
}

function buildResumePrintHtml(data: ResumeData, skills: string[], projectBullets: string[]): string {
  const safeSkills = skills.map((skill) => `<span>${escapeHtml(skill)}</span>`).join('');
  const safeBullets = projectBullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join('');

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(data.name)} Resume</title>
  <style>
    @page {
      size: A4;
      margin: 14mm;
    }

    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      background: #ffffff;
      color: #111827;
      font-family: Arial, Helvetica, sans-serif;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    .page {
      width: 100%;
      max-width: 780px;
      margin: 0 auto;
      background: #ffffff;
    }

    .header {
      text-align: center;
      border-bottom: 1px solid #d1d5db;
      padding-bottom: 14px;
      margin-bottom: 18px;
    }

    h1 {
      margin: 0;
      font-size: 26px;
      line-height: 1.15;
      letter-spacing: -0.04em;
      font-weight: 800;
    }

    .role {
      margin-top: 5px;
      font-size: 14px;
      font-weight: 700;
      color: #374151;
    }

    .contact,
    .links {
      margin-top: 6px;
      font-size: 11.5px;
      color: #4b5563;
    }

    section {
      margin-top: 16px;
    }

    .section-title {
      font-size: 11px;
      line-height: 1;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: #111827;
      border-bottom: 1px solid #e5e7eb;
      padding-bottom: 5px;
      margin-bottom: 8px;
    }

    p {
      margin: 0;
      font-size: 12.5px;
      line-height: 1.55;
      color: #374151;
    }

    .skills {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .skills span {
      border: 1px solid #d1d5db;
      border-radius: 4px;
      padding: 4px 7px;
      font-size: 11px;
      font-weight: 700;
      color: #374151;
      background: #f9fafb;
    }

    .project-head {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      align-items: baseline;
    }

    .project-title {
      font-size: 13px;
      font-weight: 800;
      color: #111827;
    }

    .project-type {
      font-size: 11px;
      font-weight: 700;
      color: #6b7280;
      white-space: nowrap;
    }

    ul {
      margin: 7px 0 0;
      padding-left: 18px;
    }

    li {
      margin: 4px 0;
      font-size: 12.5px;
      line-height: 1.5;
      color: #374151;
    }

    .education {
      font-size: 12.5px;
      line-height: 1.55;
      color: #374151;
    }

    .print-note {
      display: none;
    }

    @media screen {
      body {
        background: #f3f4f6;
        padding: 32px;
      }

      .page {
        padding: 36px;
        box-shadow: 0 24px 80px rgba(15, 23, 42, 0.18);
        border-radius: 12px;
      }

      .print-note {
        display: block;
        max-width: 780px;
        margin: 0 auto 16px;
        padding: 12px 14px;
        border-radius: 10px;
        background: #ecfdf5;
        border: 1px solid #a7f3d0;
        color: #065f46;
        font-size: 13px;
        font-weight: 700;
      }
    }
  </style>
</head>
<body>
  <div class="print-note">Print dialog nahi khula? Ctrl+P dabao, destination "Save as PDF" select karo.</div>

  <main class="page">
    <div class="header">
      <h1>${escapeHtml(data.name)}</h1>
      <div class="role">${escapeHtml(data.role)}</div>
      <div class="contact">${escapeHtml(data.email)} · ${escapeHtml(data.phone)}</div>
      <div class="links">${escapeHtml(data.links)}</div>
    </div>

    <section>
      <div class="section-title">Summary</div>
      <p>${escapeHtml(data.summary)}</p>
    </section>

    <section>
      <div class="section-title">Skills</div>
      <div class="skills">${safeSkills}</div>
    </section>

    <section>
      <div class="section-title">Projects</div>
      <div class="project-head">
        <div class="project-title">${escapeHtml(data.projectTitle)}</div>
        <div class="project-type">Full-stack</div>
      </div>
      <ul>${safeBullets}</ul>
    </section>

    <section>
      <div class="section-title">Education</div>
      <div class="education">${linesToHtml(data.education)}</div>
    </section>
  </main>

  <script>
    window.onload = function () {
      window.focus();
      setTimeout(function () {
        window.print();
      }, 250);
    };
  </script>
</body>
</html>`;
}

export const ResumeBuilderPage: React.FC = () => {
  const { user } = useApp();
  const [mode, setMode] = useState<Mode>('score');

  const [data, setData] = useState<ResumeData>(() =>
    loadDraft({
      ...DEFAULT_DATA,
      name: user?.name || DEFAULT_DATA.name,
      email: user?.email || DEFAULT_DATA.email,
    })
  );

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
    } catch {
      // Storage may be blocked.
    }
  }, [data]);

  const update = (key: keyof ResumeData, value: string) => {
    setData((current) => ({ ...current, [key]: value }));
  };

  const projectBullets = useMemo(
    () => data.projectBullets.split('\n').map((item) => item.trim()).filter(Boolean),
    [data.projectBullets]
  );

  const skills = useMemo(
    () => data.skills.split(',').map((item) => item.trim()).filter(Boolean),
    [data.skills]
  );

  const exportPdf = () => {
    const printWindow = window.open('', '_blank', 'width=900,height=1100');

    if (!printWindow) {
      window.alert('Popup blocked hai. Browser me popups allow karo, ya resume preview par Ctrl+P dabao.');
      return;
    }

    printWindow.document.open();
    printWindow.document.write(buildResumePrintHtml(data, skills, projectBullets));
    printWindow.document.close();
  };

  return (
    <div className="space-y-5">
      <div className="print:hidden">
        <PageHeader
          crumb="Career / Resume Builder"
          title={
            <>
              Build a <span className="text-grad">shortlist-safe</span> resume
            </>
          }
          sub="ATS score, keyword checks and a live one-page resume builder in the same workspace."
          actions={
            <>
              <Button variant={mode === 'score' ? 'primary' : 'secondary'} onClick={() => setMode('score')}>
                ATS score
              </Button>
              <Button variant={mode === 'builder' ? 'primary' : 'secondary'} onClick={() => setMode('builder')}>
                Builder
              </Button>
            </>
          }
        />
      </div>

      {mode === 'score' ? (
        <div className="grid gap-3 xl:grid-cols-[1fr_340px]">
          <div className="space-y-3">
            <div className="grid gap-3 md:grid-cols-4">
              <Card glow>
                <Label className="text-brand">ATS score</Label>
                <div className="mono mt-2 text-4xl font-bold tracking-[-0.06em] text-grad">78</div>
                <div className="mt-2 text-[12px] text-muted">Good, not shortlist-safe yet</div>
              </Card>
              <Card>
                <Label>Keywords</Label>
                <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em]">23</div>
                <div className="mt-2 text-[12px] text-brand">+7 over last version</div>
              </Card>
              <Card>
                <Label>Issues</Label>
                <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em] text-amber">
                  {CHECKS.filter((check) => !check.pass).length}
                </div>
                <div className="mt-2 text-[12px] text-muted">Links and bullet length</div>
              </Card>
              <Card>
                <Label>Target role</Label>
                <div className="mt-2 text-lg font-black tracking-[-0.03em]">{user?.targetRole || 'SDE Intern'}</div>
                <div className="mt-2 text-[12px] text-muted">Amazon / Microsoft track</div>
              </Card>
            </div>

            <Card>
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[15px] font-black tracking-[-0.02em]">Resume checklist</div>
                  <p className="mt-1 text-[12.5px] text-fg-2">
                    Fix warning items before applying. These block shortlisting more often than design.
                  </p>
                </div>
                <FileText className="h-5 w-5 text-brand" />
              </div>

              <div className="space-y-3">
                {CHECKS.map((check) => (
                  <div
                    key={check.title}
                    className={cn(
                      'rounded-2xl border p-4',
                      check.pass ? 'border-brand/25 bg-brand/10' : 'border-amber/25 bg-amber/10'
                    )}
                  >
                    <div className="flex items-start gap-3">
                      {check.pass ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                      ) : (
                        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber" />
                      )}
                      <div>
                        <div className="text-[13.5px] font-bold">{check.title}</div>
                        <p className="mt-1 text-[12.5px] leading-5 text-fg-2">{check.note}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[15px] font-black tracking-[-0.02em]">ATS keyword map</div>
                  <p className="mt-1 text-[12.5px] text-fg-2">Matched against SDE intern job descriptions.</p>
                </div>
                <Sparkles className="h-5 w-5 text-brand" />
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {KEYWORD_GROUPS.map((group) => (
                  <div key={group.label} className="rounded-2xl border border-border bg-surface-2 p-4">
                    <div className="mb-3 text-[13px] font-black tracking-[-0.02em]">{group.label}</div>
                    <div className="flex flex-wrap gap-2">
                      {group.words.map((word) => (
                        <Badge key={word} tone="brand">
                          {word}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-3">
            <Card glow>
              <Label className="text-brand">Top fix</Label>
              <div className="mt-2 text-lg font-black tracking-[-0.03em]">Add proof links</div>
              <p className="mt-2 text-[12.5px] leading-6 text-fg-2">
                Add GitHub and deployed demo links for PrepVerse. It makes your strongest project verifiable.
              </p>
              <Button className="mt-4 w-full" onClick={() => setMode('builder')}>
                Fix in builder
              </Button>
            </Card>

            <Card>
              <div className="mb-3 text-[15px] font-black tracking-[-0.02em]">Section scores</div>
              <div className="space-y-3.5">
                {SECTION_SCORES.map((section) => (
                  <div key={section.label}>
                    <div className="mb-1.5 flex justify-between text-[12.5px] font-medium">
                      <span>{section.label}</span>
                      <span className={cn('mono', section.weak ? 'text-rose' : 'text-muted')}>{section.value}%</span>
                    </div>
                    <Progress value={section.value} weak={section.weak} />
                  </div>
                ))}
              </div>
            </Card>

            <Card className="flex items-start gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand-2/15 text-brand-2">
                <Link2 className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[13.5px] font-bold">Link hygiene</div>
                <p className="mt-1 text-[12px] leading-5 text-muted">
                  Keep GitHub, LinkedIn and project demo links in the header.
                </p>
              </div>
            </Card>

            <Card className="flex items-start gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-amber/15 text-amber">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[13.5px] font-bold">Placement-cell safe</div>
                <p className="mt-1 text-[12px] leading-5 text-muted">One page, simple headings, no heavy graphics.</p>
              </div>
            </Card>
          </div>
        </div>
      ) : (
        <div className="grid gap-3 xl:grid-cols-[420px_1fr]">
          <div className="space-y-3">
            <Card>
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="text-[15px] font-black tracking-[-0.02em]">Basic details</div>
                  <p className="mt-1 text-[12px] text-muted">Header must be scannable in 5 seconds.</p>
                </div>
                <FileText className="h-5 w-5 text-brand" />
              </div>

              <div className="space-y-3">
                <div>
                  <Label>Name</Label>
                  <input value={data.name} onChange={(e) => update('name', e.target.value)} className={cn(FIELD, 'mt-1.5')} />
                </div>
                <div>
                  <Label>Role headline</Label>
                  <input value={data.role} onChange={(e) => update('role', e.target.value)} className={cn(FIELD, 'mt-1.5')} />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <Label>Email</Label>
                    <input value={data.email} onChange={(e) => update('email', e.target.value)} className={cn(FIELD, 'mt-1.5')} />
                  </div>
                  <div>
                    <Label>Phone</Label>
                    <input value={data.phone} onChange={(e) => update('phone', e.target.value)} className={cn(FIELD, 'mt-1.5')} />
                  </div>
                </div>
                <div>
                  <Label>Links</Label>
                  <input value={data.links} onChange={(e) => update('links', e.target.value)} className={cn(FIELD, 'mt-1.5')} />
                </div>
              </div>
            </Card>

            <Card>
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="text-[15px] font-black tracking-[-0.02em]">Summary and skills</div>
                  <p className="mt-1 text-[12px] text-muted">Match the SDE job description without keyword stuffing.</p>
                </div>
                <Sparkles className="h-5 w-5 text-brand" />
              </div>

              <div className="space-y-3">
                <div>
                  <Label>Professional summary</Label>
                  <textarea value={data.summary} onChange={(e) => update('summary', e.target.value)} className={cn(TEXTAREA, 'mt-1.5')} />
                </div>
                <div>
                  <Label>Skills, comma separated</Label>
                  <textarea value={data.skills} onChange={(e) => update('skills', e.target.value)} className={cn(TEXTAREA, 'mt-1.5')} />
                </div>
              </div>
            </Card>

            <Card>
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="text-[15px] font-black tracking-[-0.02em]">Main project</div>
                  <p className="mt-1 text-[12px] text-muted">Put your strongest proof first.</p>
                </div>
                <Briefcase className="h-5 w-5 text-brand" />
              </div>

              <div className="space-y-3">
                <div>
                  <Label>Project title</Label>
                  <input value={data.projectTitle} onChange={(e) => update('projectTitle', e.target.value)} className={cn(FIELD, 'mt-1.5')} />
                </div>
                <div>
                  <Label>Project bullets, one per line</Label>
                  <textarea value={data.projectBullets} onChange={(e) => update('projectBullets', e.target.value)} className={cn(TEXTAREA, 'mt-1.5 min-h-[132px]')} />
                </div>
                <div>
                  <Label>Education</Label>
                  <textarea value={data.education} onChange={(e) => update('education', e.target.value)} className={cn(TEXTAREA, 'mt-1.5')} />
                </div>
              </div>
            </Card>
          </div>

          <div className="space-y-3">
            <Card className="overflow-hidden p-0">
              <div className="flex items-center gap-3 border-b border-border bg-surface-2 px-5 py-4">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-brand/15 text-brand">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[15px] font-black tracking-[-0.02em]">Live resume preview</div>
                  <div className="text-[12px] text-muted">One-page campus placement format</div>
                </div>
                <Badge tone="brand" className="ml-auto">ATS 78</Badge>
              </div>

              <div className="bg-white p-6 text-[#111827]">
                <div className="border-b border-[#D1D5DB] pb-4 text-center">
                  <h2 className="text-2xl font-black tracking-[-0.04em]">{data.name}</h2>
                  <div className="mt-1 text-sm font-semibold text-[#374151]">{data.role}</div>
                  <div className="mt-2 text-xs text-[#4B5563]">{data.email} · {data.phone}</div>
                  <div className="mt-1 text-xs text-[#4B5563]">{data.links}</div>
                </div>

                <section className="mt-4">
                  <div className="text-xs font-black uppercase tracking-[0.12em]">Summary</div>
                  <p className="mt-1.5 text-[12.5px] leading-5 text-[#374151]">{data.summary}</p>
                </section>

                <section className="mt-4">
                  <div className="text-xs font-black uppercase tracking-[0.12em]">Skills</div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {skills.map((skill) => (
                      <span key={skill} className="rounded border border-[#D1D5DB] px-2 py-1 text-[11px] font-semibold text-[#374151]">
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>

                <section className="mt-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-black uppercase tracking-[0.12em]">Projects</div>
                    <span className="text-[11px] font-semibold text-[#6B7280]">Full-stack</span>
                  </div>
                  <div className="mt-2">
                    <div className="text-[13px] font-black">{data.projectTitle}</div>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[12.5px] leading-5 text-[#374151]">
                      {projectBullets.map((bullet, index) => (
                        <li key={`${index}-${bullet}`}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </section>

                <section className="mt-4">
                  <div className="text-xs font-black uppercase tracking-[0.12em]">Education</div>
                  <div className="mt-1.5 whitespace-pre-line text-[12.5px] leading-5 text-[#374151]">{data.education}</div>
                </section>
              </div>
            </Card>

            <div className="grid gap-3 md:grid-cols-3">
              <Card className="flex items-start gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand/15 text-brand">
                  <Save className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[13px] font-bold">Auto-save</div>
                  <p className="mt-1 text-[11.5px] text-muted">Draft saved in this browser.</p>
                </div>
              </Card>
              <Card className="flex items-start gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand-2/15 text-brand-2">
                  <Link2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[13px] font-bold">Proof links</div>
                  <p className="mt-1 text-[11.5px] text-muted">Keep project links in the header.</p>
                </div>
              </Card>
              <Card className="flex items-start gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-amber/15 text-amber">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[13px] font-bold">Campus format</div>
                  <p className="mt-1 text-[11.5px] text-muted">Clean one-page layout.</p>
                </div>
              </Card>
            </div>

            <Button className="w-full" onClick={exportPdf}>
              <Download className="h-4 w-4" />
              Export PDF
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeBuilderPage;