import React from 'react';
import { cn } from './ui';

type HeatmapProps = {
  weeks?: number;
  className?: string;
};

const levelClass = (level: number) => {
  if (level === 0) return 'bg-surface-3';
  if (level === 1) return 'bg-brand/25';
  if (level === 2) return 'bg-brand/55';
  if (level === 3) return 'bg-brand';
  return 'bg-grad shadow-[0_0_8px_color-mix(in_srgb,var(--t)_60%,transparent)]';
};

const makeData = (weeks: number) => {
  return Array.from({ length: weeks }, (_, week) =>
    Array.from({ length: 7 }, (_, day) => {
      const seed = Math.sin((week + 3) * 1.7 + day * 2.1) * 10000;
      const raw = seed - Math.floor(seed);
      const activeBoost = week > weeks - 9 ? 0.18 : 0;
      const score = Math.min(1, raw + activeBoost);

      if (score < 0.24) return 0;
      if (score < 0.48) return 1;
      if (score < 0.7) return 2;
      if (score < 0.88) return 3;
      return 4;
    })
  );
};

export const Heatmap: React.FC<HeatmapProps> = ({ weeks = 26, className }) => {
  const data = makeData(weeks);

  return (
    <div className={cn('w-full', className)}>
      <div className="mt-4 flex gap-[3px] overflow-hidden">
        {data.map((week, weekIndex) => (
          <div key={weekIndex} className="flex flex-col gap-[3px]">
            {week.map((level, dayIndex) => (
              <div
                key={`${weekIndex}-${dayIndex}`}
                title={`${level === 0 ? 'No' : level} practice session${level > 1 ? 's' : ''} · week ${weekIndex + 1}`}
                className={cn(
                  'h-2.5 w-2.5 cursor-default rounded-[3px] transition-transform duration-150 hover:scale-150',
                  levelClass(level)
                )}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-end gap-1.5 text-[11.5px] font-medium text-muted">
        <span>Less</span>
        <span className="h-2.5 w-2.5 rounded-[3px] bg-surface-3" />
        <span className="h-2.5 w-2.5 rounded-[3px] bg-brand/25" />
        <span className="h-2.5 w-2.5 rounded-[3px] bg-brand/55" />
        <span className="h-2.5 w-2.5 rounded-[3px] bg-brand" />
        <span className="h-2.5 w-2.5 rounded-[3px] bg-grad" />
        <span>More</span>
      </div>
    </div>
  );
};

export default Heatmap;