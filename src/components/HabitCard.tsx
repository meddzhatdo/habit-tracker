import { Trash2 } from 'lucide-react';
import type { Habit } from '../types';
import { computeStreak, today } from '../utils/dates';
import { WeekGrid } from './WeekGrid';

interface Props {
  habit: Habit;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function HabitCard({ habit, onToggle, onDelete }: Props) {
  const done = habit.completions.includes(today());
  const streak = computeStreak(habit.completions);

  return (
    <div
      className={[
        'group relative rounded-2xl p-5 transition-all duration-200',
        'bg-white/[0.04] border border-white/[0.08]',
        'hover:bg-white/[0.06] hover:border-white/[0.12]',
        done ? 'ring-1 ring-violet-500/30' : '',
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Left: check button + name */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <button
            onClick={() => onToggle(habit.id)}
            className={[
              'flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-xl',
              'transition-all duration-200 active:scale-90',
              done
                ? 'bg-violet-500 shadow-[0_0_16px_rgba(139,92,246,0.4)]'
                : 'bg-white/[0.06] hover:bg-white/[0.1]',
            ].join(' ')}
            aria-label={done ? 'Mark incomplete' : 'Mark complete'}
          >
            {done ? (
              <svg className="w-5 h-5 text-white" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8l4 4 6-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <span>{habit.emoji}</span>
            )}
          </button>

          <div className="min-w-0">
            <p
              className={[
                'font-semibold text-base leading-tight truncate transition-colors',
                done ? 'text-white' : 'text-white/80',
              ].join(' ')}
            >
              {habit.name}
            </p>
            {streak > 0 && (
              <p className="text-xs text-amber-400/80 mt-0.5 font-medium">
                🔥 {streak} day{streak !== 1 ? 's' : ''}
              </p>
            )}
          </div>
        </div>

        {/* Right: delete */}
        <button
          onClick={() => onDelete(habit.id)}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg hover:bg-white/10 text-white/30 hover:text-red-400"
          aria-label="Delete habit"
        >
          <Trash2 size={14} />
        </button>
      </div>

      <WeekGrid completions={habit.completions} />
    </div>
  );
}
