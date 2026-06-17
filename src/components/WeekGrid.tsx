import { lastNDays, getDayLabel, today } from '../utils/dates';

interface Props {
  completions: string[];
}

export function WeekGrid({ completions }: Props) {
  const days = lastNDays(7);
  const set = new Set(completions);
  const t = today();

  return (
    <div className="flex gap-2 mt-5">
      {days.map((d) => {
        const done = set.has(d);
        const isToday = d === t;
        return (
          <div key={d} className="flex flex-col items-center gap-1.5 flex-1">
            <span className="text-[10px] font-semibold text-white/25 uppercase tracking-wider">
              {getDayLabel(d)}
            </span>
            <div
              className={[
                'w-full aspect-square rounded-lg flex items-center justify-center transition-all duration-300',
                done
                  ? 'shadow-[0_0_10px_rgba(139,92,246,0.4)]'
                  : isToday
                  ? 'bg-white/[0.07] ring-1 ring-white/20'
                  : 'bg-white/[0.04]',
              ].join(' ')}
              style={done ? {
                background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
              } : {}}
            >
              {done && (
                <svg className="w-3 h-3 text-white/90" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M2 6l3 3 5-5"
                    stroke="currentColor"
                    strokeWidth="2"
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
