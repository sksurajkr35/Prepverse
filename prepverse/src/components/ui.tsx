import React from 'react';

/** Tiny class joiner */
export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

/* ---------------- Card ---------------- */
export const Card: React.FC<
  React.HTMLAttributes<HTMLDivElement> & { glow?: boolean; pad?: boolean }
> = ({ glow, pad = true, className = '', children, ...p }) => (
  <div
    className={cn(
      'relative rounded-2xl bg-surface border border-border shadow-[var(--shadow-card)] transition-colors',
      'hover:border-border-2',
      glow && 'hairline',
      pad && 'p-5',
      className
    )}
    {...p}
  >
    {children}
  </div>
);

/* ---------------- Button ---------------- */
type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
const btn: Record<Variant, string> = {
  primary:
    'relative overflow-hidden bg-grad text-white shadow-[var(--shadow-glow)] hover:-translate-y-px hover:brightness-110 ' +
    "before:content-[''] before:absolute before:inset-y-0 before:-left-[110%] before:w-[55%] " +
    'before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent ' +
    'before:transition-[left] before:duration-500 hover:before:left-[150%]',
  secondary: 'bg-surface-2 text-fg border border-border hover:bg-surface-3 hover:border-border-2',
  ghost: 'text-muted hover:text-fg hover:bg-surface-2',
  danger: 'text-rose hover:bg-rose/10',
};
export const Button: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: 'sm' | 'md' }
> = ({ variant = 'primary', size = 'md', className = '', children, ...p }) => (
  <button
    className={cn(
      'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200',
      'disabled:opacity-50 disabled:pointer-events-none',
      size === 'sm' ? 'text-xs px-3 py-2' : 'text-sm px-4 py-2.5',
      btn[variant],
      className
    )}
    {...p}
  >
    {children}
  </button>
);

/* ---------------- Badge / difficulty pill ---------------- */
type Tone = 'brand' | 'violet' | 'amber' | 'rose' | 'neutral';
const tone: Record<Tone, string> = {
  brand: 'bg-brand/15 text-brand',
  violet: 'bg-brand-2/15 text-brand-2',
  amber: 'bg-amber/15 text-amber',
  rose: 'bg-rose/15 text-rose',
  neutral: 'bg-surface-3 text-fg-2',
};
export const Badge: React.FC<{ tone?: Tone; className?: string; children: React.ReactNode }> = ({
  tone: t = 'neutral', className = '', children,
}) => (
  <span className={cn('inline-flex items-center rounded-md px-2 py-1 text-[10.5px] font-bold tracking-wide', tone[t], className)}>
    {children}
  </span>
);

export const Difficulty: React.FC<{ level: 'Easy' | 'Medium' | 'Hard' }> = ({ level }) => (
  <Badge tone={level === 'Easy' ? 'brand' : level === 'Medium' ? 'amber' : 'rose'}>{level}</Badge>
);

/* ---------------- Delta chip ---------------- */
export const Delta: React.FC<{ value: number; suffix?: string }> = ({ value, suffix = '' }) => {
  const up = value >= 0;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold',
        up ? 'bg-brand/15 text-brand' : 'bg-rose/15 text-rose'
      )}
    >
      {up ? '▲' : '▼'} {Math.abs(value)}{suffix}
    </span>
  );
};

/* ---------------- Label ---------------- */
export const Label: React.FC<{ className?: string; children: React.ReactNode }> = ({ className = '', children }) => (
  <div className={cn('text-[10.5px] font-bold uppercase tracking-[0.1em] text-muted', className)}>{children}</div>
);

/* ---------------- KPI stat with sparkline ---------------- */
export const Sparkline: React.FC<{ data: number[]; color?: string; area?: boolean }> = ({
  data, color = 'url(#pv-spark)', area = true,
}) => {
  const w = 100, h = 30, max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((d, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - 3 - ((d - min) / (max - min || 1)) * (h - 6);
    return [x, y];
  });
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="mt-3 block h-7 w-full">
      <defs>
        <linearGradient id="pv-spark" x1="0" x2="1"><stop offset="0" stopColor="#05C49E" /><stop offset="1" stopColor="#8B5CF6" /></linearGradient>
        <linearGradient id="pv-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#05C49E" stopOpacity=".25" /><stop offset="1" stopColor="#05C49E" stopOpacity="0" /></linearGradient>
      </defs>
      {area && <path d={`${line} L${w} ${h} L0 ${h} Z`} fill="url(#pv-area)" />}
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const Stat: React.FC<{
  label: string; value: React.ReactNode; delta?: number; deltaSuffix?: string;
  spark?: number[]; sparkColor?: string;
}> = ({ label, value, delta, deltaSuffix, spark, sparkColor }) => (
  <Card className="flex flex-col">
    <Label>{label}</Label>
    <div className="mono mt-2 text-[28px] font-bold leading-none tracking-tight">{value}</div>
    {delta !== undefined && <div className="mt-2"><Delta value={delta} suffix={deltaSuffix} /></div>}
    {spark && <Sparkline data={spark} color={sparkColor} area={!sparkColor} />}
  </Card>
);

/* ---------------- Page header ---------------- */
export const PageHeader: React.FC<{
  crumb?: string; title: React.ReactNode; sub?: string; actions?: React.ReactNode;
}> = ({ crumb, title, sub, actions }) => (
  <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
    <div>
      {crumb && <div className="mb-1.5 text-[11.5px] font-semibold text-muted">{crumb}</div>}
      <h1 className="text-[28px] font-extrabold leading-tight tracking-[-0.04em]">{title}</h1>
      {sub && <p className="mt-1.5 max-w-xl text-[13.5px] text-fg-2">{sub}</p>}
    </div>
    {actions && <div className="flex gap-2">{actions}</div>}
  </div>
);

/* ---------------- Progress bar ---------------- */
export const Progress: React.FC<{ value: number; weak?: boolean; className?: string }> = ({ value, weak, className = '' }) => (
  <div className={cn('h-[7px] overflow-hidden rounded-full bg-surface-3', className)}>
    <div
      className="h-full rounded-full"
      style={{ width: `${value}%`, background: weak ? 'linear-gradient(90deg,var(--ro),var(--am))' : 'var(--grad)' }}
    />
  </div>
);

/* ---------------- Empty state ---------------- */
export const EmptyState: React.FC<{ icon?: React.ReactNode; title: string; hint?: string; action?: React.ReactNode }> = ({
  icon, title, hint, action,
}) => (
  <Card className="flex flex-col items-center justify-center gap-3 py-12 text-center">
    {icon && <div className="grid h-12 w-12 place-items-center rounded-2xl bg-surface-3 text-muted">{icon}</div>}
    <div className="text-[15px] font-bold">{title}</div>
    {hint && <p className="max-w-xs text-[13px] text-fg-2">{hint}</p>}
    {action}
  </Card>
);

/* ---------------- Avatar (initials, no stock photo) ---------------- */
export const Avatar: React.FC<{ name?: string; src?: string; size?: number; className?: string }> = ({
  name = 'PV', src, size = 32, className = '',
}) => {
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  if (src) return <img src={src} alt={name} style={{ width: size, height: size }} className={cn('rounded-[10px] object-cover', className)} />;
  return (
    <div
      style={{ width: size, height: size, background: 'linear-gradient(135deg,var(--v),#EC4899)' }}
      className={cn('grid place-items-center rounded-[10px] text-[11px] font-extrabold text-white', className)}
    >
      {initials}
    </div>
  );
};