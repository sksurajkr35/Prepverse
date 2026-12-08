import React, { useState } from 'react';
import {
  Briefcase,
  Download,
  FileText,
  GraduationCap,
  Link2,
  Save,
  Sparkles,
} from 'lucide-react';

import { useApp } from '../context/AppContext';
import {
  Badge,
  Button,
  Card,
  Label,
  PageHeader,
  cn,
} from '../components/ui';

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

const FIELD =
  'w-full rounded-xl border border-border bg-surface-2 px-3 py-2.5 text-[13px] text-fg outline-none transition-colors placeholder:text-muted focus:border-brand';

const TEXTAREA =
  'custom-scrollbar min-h-[94px] w-full resize-none rounded-xl border border-border bg-surface-2 px-3 py-2.5 text-[13px] leading-6 text-fg outline-none transition-colors placeholder:text-muted focus:border-brand';

export const ResumeBuilderPage: React.FC = () => {
  const { navigate } = useApp();

  const [data, setData] = useState<ResumeData>({
    name: 'Suraj R',
    role: 'SDE Intern · Full-stack Developer',
    email: 'suraj@example.com',
    phone: '+91 98765 43210',
    links: 'github.com/suraj | linkedin.com/in/suraj | prepverse.app',
    summary:
      'Computer Science student building PrepVerse, a placement preparation platform with a real code judge, Spring Boot APIs, MySQL storage and Docker deployment.',
    skills:
      'React, TypeScript, Tailwind CSS, Java, Spring Boot, REST APIs, MySQL, Docker, Git, DSA, DBMS, OS',
    projectTitle: 'PrepVerse — Placement Preparation OS',
    projectBullets:
      'Built a Vite + React + TypeScript front end with dark-first design system and 17 placement prep modules.\nDeveloped backend APIs for authentication, progress tracking and submissions using Java, Spring Boot and MySQL.\nContainerised frontend, backend and database with Docker Compose for one-command demo setup.',
    education:
      'B.Tech in Computer Science Engineering\nFinal-year student · Target role: SDE Intern',
  });

  const update = (key: keyof ResumeData, value: string) => {
    setData((current) => ({ ...current, [key]: value }));
  };

  const projectBullets = data.projectBullets
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);

  const skills = data.skills
    .split(',')
    .map((skill) => skill.trim())
    .filter(Boolean);

  return (
    <div className="space-y-5">
      <PageHeader
        crumb="Career / Resume Builder"
        title={
          <>
            Build a <span className="text-grad">shortlist-safe</span> resume
          </>
        }
        sub="Edit on the left, preview on the right. Keep bullets measurable, one page and SDE-keyword aligned."
        actions={
          <>
            <Button variant="secondary" onClick={() => navigate('resume')}>
              ATS score
            </Button>
            <Button>
              <Download className="h-4 w-4" />
              Export PDF
            </Button>
          </>
        }
      />

      <div className="grid gap-3 xl:grid-cols-[420px_1fr]">
        <div className="space-y-3">
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-[15px] font-black tracking-[-0.02em]">
                  Basic details
                </div>
                <p className="mt-1 text-[12px] text-muted">
                  Header must be scannable in 5 seconds.
                </p>
              </div>
              <FileText className="h-5 w-5 text-brand" />
            </div>

            <div className="space-y-3">
              <div>
                <Label>Name</Label>
                <input
                  value={data.name}
                  onChange={(event) => update('name', event.target.value)}
                  className={cn(FIELD, 'mt-1.5')}
                />
              </div>

              <div>
                <Label>Role headline</Label>
                <input
                  value={data.role}
                  onChange={(event) => update('role', event.target.value)}
                  className={cn(FIELD, 'mt-1.5')}
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <Label>Email</Label>
                  <input
                    value={data.email}
                    onChange={(event) => update('email', event.target.value)}
                    className={cn(FIELD, 'mt-1.5')}
                  />
                </div>

                <div>
                  <Label>Phone</Label>
                  <input
                    value={data.phone}
                    onChange={(event) => update('phone', event.target.value)}
                    className={cn(FIELD, 'mt-1.5')}
                  />
                </div>
              </div>

              <div>
                <Label>Links</Label>
                <input
                  value={data.links}
                  onChange={(event) => update('links', event.target.value)}
                  className={cn(FIELD, 'mt-1.5')}
                />
              </div>
            </div>
          </Card>

          <Card>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-[15px] font-black tracking-[-0.02em]">
                  Summary and skills
                </div>
                <p className="mt-1 text-[12px] text-muted">
                  Match the SDE job description without keyword stuffing.
                </p>
              </div>
              <Sparkles className="h-5 w-5 text-brand" />
            </div>

            <div className="space-y-3">
              <div>
                <Label>Professional summary</Label>
                <textarea
                  value={data.summary}
                  onChange={(event) => update('summary', event.target.value)}
                  className={cn(TEXTAREA, 'mt-1.5')}
                />
              </div>

              <div>
                <Label>Skills</Label>
                <textarea
                  value={data.skills}
                  onChange={(event) => update('skills', event.target.value)}
                  className={cn(TEXTAREA, 'mt-1.5')}
                />
              </div>
            </div>
          </Card>

          <Card>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-[15px] font-black tracking-[-0.02em]">
                  Main project
                </div>
                <p className="mt-1 text-[12px] text-muted">
                  Put your strongest proof first.
                </p>
              </div>
              <Briefcase className="h-5 w-5 text-brand" />
            </div>

            <div className="space-y-3">
              <div>
                <Label>Project title</Label>
                <input
                  value={data.projectTitle}
                  onChange={(event) => update('projectTitle', event.target.value)}
                  className={cn(FIELD, 'mt-1.5')}
                />
              </div>

              <div>
                <Label>Project bullets, one per line</Label>
                <textarea
                  value={data.projectBullets}
                  onChange={(event) =>
                    update('projectBullets', event.target.value)
                  }
                  className={cn(TEXTAREA, 'mt-1.5 min-h-[132px]')}
                />
              </div>

              <div>
                <Label>Education</Label>
                <textarea
                  value={data.education}
                  onChange={(event) => update('education', event.target.value)}
                  className={cn(TEXTAREA, 'mt-1.5')}
                />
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
                <div className="text-[15px] font-black tracking-[-0.02em]">
                  Live resume preview
                </div>
                <div className="text-[12px] text-muted">
                  One-page campus placement format
                </div>
              </div>
              <Badge tone="brand" className="ml-auto">
                ATS 78
              </Badge>
            </div>

            <div className="bg-white p-6 text-[#111827] shadow-inner">
              <div className="border-b border-[#D1D5DB] pb-4 text-center">
                <h2 className="text-2xl font-black tracking-[-0.04em]">
                  {data.name}
                </h2>
                <div className="mt-1 text-sm font-semibold text-[#374151]">
                  {data.role}
                </div>
                <div className="mt-2 text-xs text-[#4B5563]">
                  {data.email} · {data.phone}
                </div>
                <div className="mt-1 text-xs text-[#4B5563]">
                  {data.links}
                </div>
              </div>

              <section className="mt-4">
                <div className="text-xs font-black uppercase tracking-[0.12em] text-[#111827]">
                  Summary
                </div>
                <p className="mt-1.5 text-[12.5px] leading-5 text-[#374151]">
                  {data.summary}
                </p>
              </section>

              <section className="mt-4">
                <div className="text-xs font-black uppercase tracking-[0.12em] text-[#111827]">
                  Skills
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded border border-[#D1D5DB] px-2 py-1 text-[11px] font-semibold text-[#374151]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>

              <section className="mt-4">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-black uppercase tracking-[0.12em] text-[#111827]">
                    Projects
                  </div>
                  <span className="text-[11px] font-semibold text-[#6B7280]">
                    Full-stack
                  </span>
                </div>

                <div className="mt-2">
                  <div className="text-[13px] font-black text-[#111827]">
                    {data.projectTitle}
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[12.5px] leading-5 text-[#374151]">
                    {projectBullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </section>

              <section className="mt-4">
                <div className="text-xs font-black uppercase tracking-[0.12em] text-[#111827]">
                  Education
                </div>
                <div className="mt-1.5 whitespace-pre-line text-[12.5px] leading-5 text-[#374151]">
                  {data.education}
                </div>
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
                <p className="mt-1 text-[11.5px] text-muted">
                  Local draft saved while editing.
                </p>
              </div>
            </Card>

            <Card className="flex items-start gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand-2/15 text-brand-2">
                <Link2 className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[13px] font-bold">Proof links</div>
                <p className="mt-1 text-[11.5px] text-muted">
                  Keep project links in the header.
                </p>
              </div>
            </Card>

            <Card className="flex items-start gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-amber/15 text-amber">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[13px] font-bold">Campus format</div>
                <p className="mt-1 text-[11.5px] text-muted">
                  Clean one-page layout.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilderPage;