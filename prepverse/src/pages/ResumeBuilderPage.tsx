import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  Download,
  FileText,
  GraduationCap,
  Link2,
  Loader2,
  Save,
  Sparkles,
} from 'lucide-react';
import { jsPDF } from 'jspdf';

import { useApp } from '../context/AppContext';
import { Badge, Button, Card, Label, PageHeader, Progress, cn } from '../components/ui';


/* ====== PV_RESUME_V5 marker: is string ka naam verify karne ke liye use karna ====== */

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

type KeywordGroup = { label: string; words: string[] };

const FIELD =
  'w-full rounded-xl border border-border bg-surface-2 px-3 py-2.5 text-[13px] text-fg outline-none transition-colors placeholder:text-muted focus:border-brand';

const TEXTAREA =
  'custom-scrollbar min-h-[94px] w-full resize-none rounded-xl border border-border bg-surface-2 px-3 py-2.5 text-[13px] leading-6 text-fg outline-none transition-colors placeholder:text-muted focus:border-brand';

const checks = [
  { title: 'Project impact is quantified', status: 'pass', note: 'PrepVerse mentions judge service, Docker, backend APIs and measurable modules.' },
  { title: 'ATS keywords for SDE role', status: 'pass', note: 'React, TypeScript, Java, Spring Boot, MySQL and Docker found.' },
  { title: 'Bullet length under control', status: 'warn', note: 'Two bullets may cross 28 words. Keep every bullet crisp and measurable.' },
  { title: 'Proof links present', status: 'warn', note: 'Add GitHub, LinkedIn and deployed project demo links in the header.' },
];

const keywordGroups: KeywordGroup[] = [
  { label: 'Frontend', words: ['React', 'TypeScript', 'Tailwind', 'Vite'] },
  { label: 'Backend', words: ['Java', 'Spring Boot', 'REST API', 'JWT'] },
  { label: 'Database', words: ['MySQL', 'Indexing', 'Schema Design'] },
  { label: 'DevOps', words: ['Docker', 'Nginx', 'Git'] },
];

const sectionScores = [
  { label: 'Projects', value: 86 },
  { label: 'Skills', value: 78 },
  { label: 'Experience', value: 52, weak: true },
  { label: 'Education', value: 82 },
];

/* jsPDF ke Helvetica font mein kuch unicode nahi hota, isliye ASCII-safe banate hain */
function ascii(value: string): string {
  return value
    .replace(/[·•]/g, '|')
    .replace(/[—–]/g, '-')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/₹/g, 'Rs.')
    .replace(/[^\x20-\x7E\n]/g, '')
    .trim();
}

function downloadResumePdf(data: ResumeData, skills: string[], bullets: string[]): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const M = 48;
  const W = pageW - M * 2;
  let y = M;

  const space = (h: number) => {
    if (y + h > pageH - M) {
      doc.addPage();
      y = M;
    }
  };

  const font = (size: number, style: 'normal' | 'bold', g: number) => {
    doc.setFont('helvetica', style);
    doc.setFontSize(size);
    doc.setTextColor(g, g, g);
  };

  const center = (text: string, size: number, style: 'normal' | 'bold', g: number) => {
    const v = ascii(text);
    if (!v) return;
    font(size, style, g);
    (doc.splitTextToSize(v, W) as string[]).forEach((line) => {
      space(size * 1.4);
      doc.text(line, pageW / 2, y + size, { align: 'center' });
      y += size * 1.4;
    });
  };

  const para = (text: string, indent = 0) => {
    const v = ascii(text);
    if (!v) return;
    font(10.5, 'normal', 55);
    (doc.splitTextToSize(v, W - indent) as string[]).forEach((line) => {
      space(15);
      doc.text(line, M + indent, y + 10.5);
      y += 15;
    });
  };

  const heading = (title: string) => {
    space(32);
    y += 12;
    font(9.5, 'bold', 17);
    doc.text(title.toUpperCase(), M, y + 9.5, { charSpace: 1 });
    y += 14;
    doc.setDrawColor(210);
    doc.setLineWidth(0.8);
    doc.line(M, y, pageW - M, y);
    y += 7;
  };

  center(data.name || 'Your Name', 20, 'bold', 17);
  center(data.role, 11.5, 'bold', 55);
  center(`${data.email}  |  ${data.phone}`, 9.5, 'normal', 75);
  center(data.links, 9.5, 'normal', 75);
  y += 6;
  doc.setDrawColor(190);
  doc.setLineWidth(1);
  doc.line(M, y, pageW - M, y);

  if (ascii(data.summary)) {
    heading('Summary');
    para(data.summary);
  }

  if (skills.length) {
    heading('Skills');
    para(skills.join('  |  '));
  }

  if (ascii(data.projectTitle) || bullets.length) {
    heading('Projects');
    space(18);
    font(11, 'bold', 17);
    doc.text(ascii(data.projectTitle), M, y + 11);
    y += 18;
    bullets.forEach((b) => {
      const v = ascii(b);
      if (!v) return;
      font(10.5, 'normal', 55);
      (doc.splitTextToSize(v, W - 14) as string[]).forEach((line, i) => {
        space(15);
        if (i === 0) {
          doc.setFillColor(55);
          doc.circle(M + 4, y + 7, 1.6, 'F');
        }
        doc.text(line, M + 14, y + 10.5);
        y += 15;
      });
      y += 2;
    });
  }

  const edu = data.education.split('\n').map((l) => l.trim()).filter(Boolean);
  if (edu.length) {
    heading('Education');
    edu.forEach((l) => para(l));
  }

  const fileName = (ascii(data.name).replace(/\s+/g, '_') || 'Resume') + '_Resume.pdf';
  doc.save(fileName);
}

export const ResumeBuilderPage: React.FC = () => {
  const { user } = useApp();
  const [mode, setMode] = useState<Mode>('score');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const [data, setData] = useState<ResumeData>({
    name: user?.name || 'Suraj R',
    role: 'SDE Intern | Full-stack Developer',
    email: user?.email || 'suraj@example.com',
    phone: '+91 98765 43210',
    links: 'github.com/sksurajkr35 | linkedin.com/in/suraj | prepverse.app',
    summary:
      'Computer Science student building PrepVerse, a placement preparation platform with a real code judge, Spring Boot APIs, MySQL storage and Docker deployment.',
    skills: 'React, TypeScript, Tailwind CSS, Java, Spring Boot, REST APIs, MySQL, Docker, Git, DSA, DBMS, OS',
    projectTitle: 'PrepVerse - Placement Preparation OS',
    projectBullets:
      'Built a Vite + React + TypeScript frontend with a dark-first design system and 17 placement prep modules.\nDeveloped backend APIs for authentication, progress tracking and submissions using Java, Spring Boot and MySQL.\nContainerised frontend, backend and database with Docker Compose for one-command demo setup.',
    education: 'B.Tech in Computer Science Engineering\nFinal-year student | Target role: SDE Intern',
  });

  const update = (key: keyof ResumeData, value: string) =>
    setData((current) => ({ ...current, [key]: value }));

  const projectBullets = useMemo(
    () => data.projectBullets.split('\n').map((i) => i.trim()).filter(Boolean),
    [data.projectBullets]
  );

  const skills = useMemo(
    () => data.skills.split(',').map((i) => i.trim()).filter(Boolean),
    [data.skills]
  );

  const handleDownload = () => {
    setBusy(true);
    setErr(null);
    try {
      downloadResumePdf(data, skills, projectBullets);
    } catch (e) {
      console.error('Resume PDF failed:', e);
      setErr('PDF nahi bana. Browser console (F12) ka error bhejo.');
    } finally {
      setBusy(false);
    }
  };

  const DownloadBtn = ({ full }: { full?: boolean }) => (
    <Button onClick={handleDownload} disabled={busy} className={full ? 'w-full' : undefined}>
      {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
      {busy ? 'Preparing...' : 'Download PDF'}
    </Button>
  );

  return (
    <div className="space-y-5">
      <PageHeader
        crumb="Career / Resume Builder"
        title={<>Build a <span className="text-grad">shortlist-safe</span> resume</>}
        sub="ATS score, keyword checks and a live one-page resume builder in the same workspace."
        actions={
          <>
            <Button variant={mode === 'score' ? 'primary' : 'secondary'} onClick={() => setMode('score')}>
              ATS score
            </Button>
            <Button variant={mode === 'builder' ? 'primary' : 'secondary'} onClick={() => setMode('builder')}>
              Builder
            </Button>
            <Button variant="secondary" onClick={handleDownload} disabled={busy}>
              <Download className="h-4 w-4" />
              PDF
            </Button>
          </>
        }
      />

      {err && (
        <Card className="border-rose/30 bg-rose/10">
          <div className="flex items-center gap-2 text-[13px] font-bold text-rose">
            <AlertTriangle className="h-4 w-4" />
            {err}
          </div>
        </Card>
      )}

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
                <div className="mono mt-2 text-3xl font-bold tracking-[-0.05em] text-amber">2</div>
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
                {checks.map((item) => {
                  const pass = item.status === 'pass';
                  return (
                    <div key={item.title} className={cn('rounded-2xl border p-4', pass ? 'border-brand/25 bg-brand/10' : 'border-amber/25 bg-amber/10')}>
                      <div className="flex items-start gap-3">
                        {pass ? (
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                        ) : (
                          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber" />
                        )}
                        <div>
                          <div className="text-[13.5px] font-bold">{item.title}</div>
                          <p className="mt-1 text-[12.5px] leading-5 text-fg-2">{item.note}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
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
                {keywordGroups.map((group) => (
                  <div key={group.label} className="rounded-2xl border border-border bg-surface-2 p-4">
                    <div className="mb-3 text-[13px] font-black tracking-[-0.02em]">{group.label}</div>
                    <div className="flex flex-wrap gap-2">
                      {group.words.map((word) => (
                        <Badge key={word} tone="brand">{word}</Badge>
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
              <Button className="mt-4 w-full" onClick={() => setMode('builder')}>Fix in builder</Button>
            </Card>

            <Card>
              <div className="mb-3 text-[15px] font-black tracking-[-0.02em]">Section scores</div>
              <div className="space-y-3.5">
                {sectionScores.map((section) => (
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

            <DownloadBtn full />

            <Card className="flex items-start gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand-2/15 text-brand-2">
                <Link2 className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[13.5px] font-bold">Link hygiene</div>
                <p className="mt-1 text-[12px] leading-5 text-muted">Keep GitHub, LinkedIn and project demo links in the header.</p>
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
            <Card pad={false} className="overflow-hidden">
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
                      <span key={skill} className="rounded border border-[#D1D5DB] px-2 py-1 text-[11px] font-semibold text-[#374151]">{skill}</span>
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
                  <div className="text-[13px] font-bold">Live preview</div>
                  <p className="mt-1 text-[11.5px] text-muted">Edits update instantly.</p>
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

            <DownloadBtn full />
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeBuilderPage;
