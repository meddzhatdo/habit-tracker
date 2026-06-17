import { useEffect, useRef, useState } from 'react';
import { Trash2 } from 'lucide-react';
import type { Habit } from '../types';
import { computeStreak, today } from '../utils/dates';
import { WeekGrid } from './WeekGrid';

interface Props {
  habit: Habit;
  index: number;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function HabitCard({ habit, index, onToggle, onDelete }: Props) {
  const done = habit.completions.includes(today());
  const streak = computeStreak(habit.completions);
  const [animating, setAnimating] = useState(false);
  const prevDone = useRef(done);

  useEffect(() => {
    if (done && !prevDone.current) {
      setAnimating(true);
      const t = setTimeout(() => setAnimating(false), 700);
      return () => clearTimeout(t);
    }
    prevDone.current = done;
  }, [done]);

  return (
    <div
      className={[
        'group relative rounded-2xl p-6 transition-all duration-300',
        'habit-card animate-slide-up',
        'bg-white/[0.04] border border-white/[0.08]',
        'hover:bg-white/[0.055] hover:border-white/[0.13]',
        done ? 'border-violet-500/25 bg-violet-500/[0.04]' : '',
        animating ? 'animate-card-pulse' : '',
      ].join(' ')}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Left: check button + name */}
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <button
            onClick={() => onToggle(habit.id)}
            className={[
              'flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center text-3xl',
              'transition-colors duration-200',
              done
                ? 'shadow-[0_0_24px_rgba(139,92,246,0.5)]'
                : 'bg-white/[0.06] hover:bg-white/[0.11]',
              animating ? 'animate-check-pop' : '',
            ].join(' ')}
            style={done ? {
              background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
            } : {}}
            aria-label={done ? 'Mark incomplete' : 'Mark complete'}
          >
            {done ? (
              <svg
                className={['w-6 h-6 text-white', animating ? 'animate-check-draw' : ''].join(' ')}
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M3 8l4 4 6-6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={animating ? undefined : { strokeDasharray: 20, strokeDashoffset: 0 }}
                />
              </svg>
            ) : (
              <span>{habit.emoji}</span>
            )}
          </button>

          <div className="min-w-0">
            <p
              className={[
                'font-semibold text-base leading-tight truncate transition-colors duration-200',
                done ? 'text-white' : 'text-white/75',
              ].join(' ')}
            >
              {habit.name}
            </p>
            {streak > 0 ? (
              <p className="text-xs text-amber-400/90 mt-1 font-medium">
                🔥 {streak} day{streak !== 1 ? 's' : ''}
              </p>
            ) : (
              <p className="text-xs text-white/20 mt-1">Start your streak today</p>
            )}
          </div>
        </div>

        {/* Right: delete */}
        <button
          onClick={() => onDelete(habit.id)}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg hover:bg-white/10 text-white/25 hover:text-red-400"
          aria-label="Delete habit"
        >
          <Trash2 size={14} />
        </button>
      </div>

      <WeekGrid completions={habit.completions} />
    </div>
  );
}
