import type { Habit } from '../types';
import { getCurrentWeekDays, today } from '../utils/dates';

const DAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

// Shared column template: name col + 7 fixed-width day cols
// 1.75rem (28px) × 7 = 196px + gaps — leaves ~100px for names at 375px
const GRID_COLS = 'grid-cols-[1fr_repeat(7,1.75rem)]';

interface CellProps {
  done: boolean;
  isToday: boolean;
  isFuture: boolean;
}

function Cell({ done, isToday, isFuture }: CellProps) {
  return (
    <div className="flex items-center justify-center">
      <div
        className={[
          'w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-200',
          done
            ? isToday ? 'shadow-[0_0_12px_rgba(139,92,246,0.55)]' : 'opacity-90'
            : isToday ? 'ring-2 ring-violet-500/50 bg-violet-500/[0.07]'
            : isFuture ? 'bg-white/[0.02]'
            : 'bg-white/[0.04]',
        ].join(' ')}
        style={done ? { background: 'linear-gradient(135deg, #7c3aed, #a855f7)' } : {}}
      >
        {done ? (
          <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : isToday ? (
          <div className="w-1.5 h-1.5 rounded-full bg-violet-400/70" />
        ) : null}
      </div>
    </div>
  );
}

interface Props {
  habits: Habit[];
}

export function WeeklyOverview({ habits }: Props) {
  if (habits.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-5xl mb-4">📅</div>
        <p className="text-white/40 text-sm font-medium">No habits to show.</p>
        <p className="text-white/20 text-sm mt-1">Add some habits in Today view first.</p>
      </div>
    );
  }

  const days = getCurrentWeekDays();
  const t = today();

  const rates = days.map((d) => {
    const count = habits.filter((h) => h.completions.includes(d)).length;
    return habits.length > 0 ? count / habits.length : 0;
  });

  return (
    <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl overflow-hidden">
      {/* Day headers */}
      <div className={`grid ${GRID_COLS} px-3 pt-4 pb-2 gap-x-0.5`}>
        <div />
        {days.map((d, i) => (
          <div
            key={d}
            className={[
              'text-center text-[11px] font-bold uppercase tracking-wider',
              d === t ? 'text-violet-400' : 'text-white/25',
            ].join(' ')}
          >
            {DAY_LABELS[i]}
          </div>
        ))}
      </div>

      {/* Habit rows */}
      <div className="divide-y divide-white/[0.04]">
        {habits.map((habit) => {
          const set = new Set(habit.completions);
          return (
            <div
              key={habit.id}
              className={`grid ${GRID_COLS} items-center px-3 py-2.5 gap-x-0.5`}
            >
              <div className="flex items-center gap-1.5 min-w-0 pr-1">
                <span className="text-base leading-none flex-shrink-0">{habit.emoji}</span>
                <span className="text-xs text-white/55 font-medium truncate">{habit.name}</span>
              </div>
              {days.map((d) => (
                <Cell key={d} done={set.has(d)} isToday={d === t} isFuture={d > t} />
              ))}
            </div>
          );
        })}
      </div>

      {/* Daily completion rate */}
      <div className={`grid ${GRID_COLS} px-3 pt-2 pb-4 gap-x-0.5 border-t border-white/[0.04]`}>
        <div className="text-[10px] text-white/20 font-medium self-center">Rate</div>
        {rates.map((rate, i) => {
          const d = days[i];
          const isToday = d === t;
          const isFuture = d > t;
          return (
            <div key={d} className="flex flex-col items-center gap-1">
              <div className="w-full h-1 bg-white/[0.06] rounded-full overflow-hidden">
                {!isFuture && rate > 0 && (
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${rate * 100}%`,
                      background: isToday
                        ? 'linear-gradient(90deg, #7c3aed, #a855f7)'
                        : 'rgba(139,92,246,0.6)',
                    }}
                  />
                )}
              </div>
              {!isFuture && (
                <span className="text-[9px] text-white/20 font-medium">
                  {Math.round(rate * 100)}%
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
