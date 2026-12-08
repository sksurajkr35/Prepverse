import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  BarChart3,
  Building2,
  CheckCircle2,
  Code2,
  FileCheck2,
  Search,
  Server,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react';

import { useApp } from '../context/AppContext';
import { apiFetch, getToken } from '../services/api';
import {
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  Label,
  PageHeader,
  Progress,
  cn,
} from '../components/ui';

type Tab = 'overview' | 'users' | 'content';

interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  role: string;
  college?: string;
  problemsSolved?: number;
  readiness?: number;
  status?: 'active' | 'blocked';
}

interface AdminStats {
  totalUsers: number;
  activeToday: number;
  totalSubmissions: number;
  totalProblems: number;
  totalMockTests: number;
  totalCompanies: number;
}

const DEMO_STATS: AdminStats = {
  totalUsers: 1248,
  activeToday: 317,
  totalSubmissions: 48921,
  totalProblems: 52,
  totalMockTests: 18,
  totalCompanies: 12,
};

const DEMO_USERS: AdminUserRow[] = [
  { id: 'u1', name: 'Aarav Mehta', email: 'aarav@college.edu', role: 'student', college: 'NIT Trichy', problemsSolved: 214, readiness: 94, status: 'active' },
  { id: 'u2', name: 'Nisha Kapoor', email: 'nisha@college.edu', role: 'student', college: 'IIIT Hyderabad', problemsSolved: 198, readiness: 91, status: 'active' },
  { id: 'u3', name: 'Rahul Verma', email: 'rahul@college.edu', role: 'student', college: 'VIT Vellore', problemsSolved: 176, readiness: 88, status: 'active' },
  { id: 'u4', name: 'Suraj R', email: 'suraj@example.com', role: 'admin', college: 'Your College', problemsSolved: 127, readiness: 74, status: 'active' },
  { id: 'u5', name: 'Kriti Sharma', email: 'kriti@college.edu', role: 'student', college: 'SRM', problemsSolved: 119, readiness: 73, status: 'active' },
  { id: 'u6', name: 'Dev Patel', email: 'dev@college.edu', role: 'student', college: 'DAIICT', problemsSolved: 98, readiness: 70, status: 'blocked' },
];

const CONTENT = [
  { kind: 'Problems', count: 52, icon: Code2, tone: 'brand', note: 'DSA problems across 14 topics' },
  { kind: 'Mock Tests', count: 18, icon: FileCheck2, tone: 'violet', note: 'Company-pattern timed papers' },
  { kind: 'Companies', count: 12, icon: Building2, tone: 'amber', note: 'Hiring patterns and rounds' },
] as const;

export const AdminPage: React.FC = () => {
  const { user } = useApp();
  const [tab, setTab] = useState<Tab>('overview');
  const [stats, setStats] = useState<AdminStats>(DEMO_STATS);
  const [users, setUsers] = useState<AdminUserRow[]>(DEMO_USERS);
  const [query, setQuery] = useState('');
  const [live, setLive] = useState(false);

  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    if (!isAdmin || !getToken()) return;

    apiFetch<AdminStats>('/api/admin/stats')
      .then((data) => {
        if (data && typeof data.totalUsers === 'number') {
          setStats(data);
          setLive(true);
        }
      })
      .catch(() => {
        // Demo stats remain visible.
      });

    apiFetch<AdminUserRow[]>('/api/admin/users')
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setUsers(data);
          setLive(true);
        }
      })
      .catch(() => {
        // Demo users remain visible.
      });
  }, [isAdmin]);

  const filteredUsers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;

    return users.filter(
      (row) =>
        row.name.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q) ||
        (row.college || '').toLowerCase().includes(q)
    );
  }, [users, query]);

  const toggleBlock = (id: string) => {
    setUsers((current) =>
      current.map((row) =>
        row.id === id
          ? { ...row, status: row.status === 'blocked' ? 'active' : 'blocked' }
          : row
      )
    );
  };

  const removeUser = (id: string) => {
    setUsers((current) => current.filter((row) => row.id !== id));
  };

  if (!isAdmin) {
    return (
      <div className="space-y-5">
        <PageHeader crumb="Account / Admin" title="Admin panel" />
        <EmptyState
          icon={<ShieldAlert className="h-6 w-6" />}
          title="Admin access required"
          hint="This area is restricted to accounts with the admin role. Switch to an admin account to continue."
        />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <PageHeader
        crumb="Account / Admin"
        title={
          <>
            Platform <span className="text-grad">control center</span>
          </>
        }
        sub="Monitor users, submissions and content health. Live when backend admin endpoints respond, demo baseline otherwise."
        actions={
          <Badge tone={live ? 'brand' : 'amber'}>
            {live ? 'Live data' : 'Demo data'}
          </Badge>
        }
      />

      <div className="flex flex-wrap items-center gap-2">
        {([
          { id: 'overview', label: 'Overview', icon: BarChart3 },
          { id: 'users', label: 'Users', icon: Users },
          { id: 'content', label: 'Content', icon: Server },
        ] as const).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={cn(
                'inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-[12.5px] font-bold transition-colors',
                active
                  ? 'border-brand/40 bg-brand/10 text-fg'
                  : 'border-border bg-surface-2 text-muted hover:text-fg'
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {tab === 'overview' && (
        <div className="space-y-3">
          <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-6">
            <Card>
              <Label>Total users</Label>
              <div className="mono mt-2 text-2xl font-bold tracking-[-0.05em]">{stats.totalUsers}</div>
            </Card>
            <Card>
              <Label>Active today</Label>
              <div className="mono mt-2 text-2xl font-bold tracking-[-0.05em] text-brand">{stats.activeToday}</div>
            </Card>
            <Card>
              <Label>Submissions</Label>
              <div className="mono mt-2 text-2xl font-bold tracking-[-0.05em]">{stats.totalSubmissions}</div>
            </Card>
            <Card>
              <Label>Problems</Label>
              <div className="mono mt-2 text-2xl font-bold tracking-[-0.05em]">{stats.totalProblems}</div>
            </Card>
            <Card>
              <Label>Mock tests</Label>
              <div className="mono mt-2 text-2xl font-bold tracking-[-0.05em]">{stats.totalMockTests}</div>
            </Card>
            <Card>
              <Label>Companies</Label>
              <div className="mono mt-2 text-2xl font-bold tracking-[-0.05em]">{stats.totalCompanies}</div>
            </Card>
          </div>

          <div className="grid gap-3 xl:grid-cols-[1fr_340px]">
            <Card>
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="text-[15px] font-black tracking-[-0.02em]">Platform engagement</div>
                  <p className="mt-1 text-[12.5px] text-fg-2">Rolling 7-day active user share.</p>
                </div>
                <Activity className="h-5 w-5 text-brand" />
              </div>

              <div className="space-y-3.5">
                {[
                  ['Mon', 68],
                  ['Tue', 72],
                  ['Wed', 61],
                  ['Thu', 77],
                  ['Fri', 83],
                  ['Sat', 91],
                  ['Sun', 74],
                ].map(([day, value]) => (
                  <div key={day as string}>
                    <div className="mb-1.5 flex justify-between text-[12.5px] font-medium">
                      <span>{day}</span>
                      <span className="mono text-muted">{value}%</span>
                    </div>
                    <Progress value={Number(value)} />
                  </div>
                ))}
              </div>
            </Card>

            <div className="space-y-3">
              <Card glow>
                <div className="flex items-start gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/15 text-brand">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div>
                    <Label className="text-brand">This week</Label>
                    <div className="mt-2 text-lg font-black tracking-[-0.03em]">+184 new users</div>
                    <p className="mt-2 text-[12.5px] leading-6 text-fg-2">
                      Submissions up 22% ahead of the upcoming Amazon and TCS drives.
                    </p>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="mb-3 flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-brand" />
                  <div className="text-[15px] font-black tracking-[-0.02em]">System health</div>
                </div>
                <div className="space-y-2">
                  {[
                    ['API', 'Operational'],
                    ['Judge service', 'Operational'],
                    ['Database', 'Operational'],
                  ].map(([name, state]) => (
                    <div
                      key={name}
                      className="flex items-center justify-between rounded-2xl border border-border bg-surface-2 px-3 py-2.5"
                    >
                      <span className="text-[12.5px] font-semibold">{name}</span>
                      <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-brand">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {state}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      )}

      {tab === 'users' && (
        <Card>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-[220px] flex-1 items-center gap-2 rounded-2xl border border-border bg-surface-2 px-3 py-2.5">
              <Search className="h-4 w-4 text-muted" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by name, email or college..."
                className="w-full bg-transparent text-[13px] text-fg outline-none placeholder:text-muted"
              />
            </div>
            <Badge tone="brand">{filteredUsers.length} users</Badge>
          </div>

          {filteredUsers.length === 0 ? (
            <EmptyState
              icon={<Users className="h-6 w-6" />}
              title="No users matched"
              hint="Try a different name, email or college."
            />
          ) : (
            <div className="overflow-hidden rounded-2xl border border-border">
              <div className="grid grid-cols-[1fr_130px_90px_120px] gap-3 border-b border-border bg-surface-2 px-4 py-3 text-[11px] font-bold uppercase tracking-[0.09em] text-muted max-lg:hidden">
                <div>User</div>
                <div>College</div>
                <div>Solved</div>
                <div className="text-right">Actions</div>
              </div>

              <div className="divide-y divide-border">
                {filteredUsers.map((row) => (
                  <div
                    key={row.id}
                    className="grid gap-3 px-4 py-4 transition-colors hover:bg-surface-2 lg:grid-cols-[1fr_130px_90px_120px] lg:items-center"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar name={row.name} size={36} />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-[13.5px] font-black tracking-[-0.02em]">{row.name}</span>
                          {row.role === 'admin' && <Badge tone="rose">Admin</Badge>}
                          {row.status === 'blocked' && <Badge tone="amber">Blocked</Badge>}
                        </div>
                        <div className="mt-0.5 truncate text-[12px] text-muted">{row.email}</div>
                      </div>
                    </div>

                    <div className="truncate text-[12.5px] font-semibold text-fg-2">{row.college || '—'}</div>

                    <div className="mono text-[13px] font-bold">{row.problemsSolved ?? 0}</div>

                    <div className="flex justify-end gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => toggleBlock(row.id)}
                        disabled={row.role === 'admin'}
                      >
                        <UserCheck className="h-3.5 w-3.5" />
                        {row.status === 'blocked' ? 'Unblock' : 'Block'}
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => removeUser(row.id)}
                        disabled={row.role === 'admin'}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
      )}

      {tab === 'content' && (
        <div className="space-y-3">
          <div className="grid gap-3 md:grid-cols-3">
            {CONTENT.map((item) => {
              const Icon = item.icon;

              return (
                <Card key={item.kind}>
                  <div className="flex items-start justify-between">
                    <div
                      className={cn(
                        'grid h-11 w-11 place-items-center rounded-2xl',
                        item.tone === 'amber'
                          ? 'bg-amber/15 text-amber'
                          : item.tone === 'violet'
                            ? 'bg-brand-2/15 text-brand-2'
                            : 'bg-brand/15 text-brand'
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="mono text-2xl font-bold tracking-[-0.05em]">{item.count}</div>
                  </div>
                  <div className="mt-4 text-[14px] font-black tracking-[-0.02em]">{item.kind}</div>
                  <p className="mt-1 text-[12.5px] text-muted">{item.note}</p>
                  <div className="mt-4 flex gap-2">
                    <Button size="sm" variant="secondary">Manage</Button>
                    <Button size="sm">Add new</Button>
                  </div>
                </Card>
              );
            })}
          </div>

          <Card>
            <div className="mb-4 flex items-center gap-2">
              <Server className="h-5 w-5 text-brand" />
              <div className="text-[15px] font-black tracking-[-0.02em]">Recent content activity</div>
            </div>

            <div className="divide-y divide-border">
              {[
                ['Problem added', 'Trapping Rain Water', 'Hard · Arrays', '2h ago'],
                ['Mock published', 'Amazon SDE Mock v3', 'Coding · 90 min', '5h ago'],
                ['Company updated', 'Microsoft hiring rounds', '4 rounds', '1d ago'],
                ['Problem edited', 'Course Schedule II', 'Medium · Graphs', '2d ago'],
              ].map(([action, title, meta, time]) => (
                <div key={title} className="flex items-center gap-3 py-3">
                  <div className="grid h-8 w-8 place-items-center rounded-xl bg-brand/15 text-brand">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-bold">
                      {action}: <span className="text-fg-2">{title}</span>
                    </div>
                    <div className="text-[11.5px] text-muted">{meta}</div>
                  </div>
                  <span className="mono text-[11px] text-muted">{time}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default AdminPage;