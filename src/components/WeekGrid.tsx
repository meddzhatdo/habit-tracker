import { lastNDays, getDayLabel, today } from '../utils/dates';

interface Props {
  completions: string[];
}

export function WeekGrid({ completions }: Props) {
  const days = lastNDays(7);
  const set = new Set(completions);
  const t = today();

  return (
    <div className="flex gap-1.5 mt-3">
      {days.map((d) => {
        const done = set.has(d);
        const isToday = d === t;
        return (
          <div key={d} className="flex flex-col items-center gap-1">
            <span className="text-[10px] font-medium text-white/30 uppercase tracking-wide">
              {getDayLabel(d)}
            </span>
            <div
              className={[
                'w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-200',
                done
                  ? 'bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.5)]'
                  : isToday
                  ? 'bg-white/5 ring-1 ring-white/20'
                  : 'bg-white/5',
              ].join(' ')}
            >
              {done && (
                <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M2 6l3 3 5-5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
