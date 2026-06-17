import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Trash2 } from 'lucide-react';
import type { Habit } from '../types';
import { computeStreak, today } from '../utils/dates';
import { StreakBadge } from './StreakBadge';
import { WeekGrid } from './WeekGrid';

interface Props {
  habit: Habit;
  index: number;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

function burst(btn: HTMLButtonElement) {
  const rect = btn.getBoundingClientRect();
  confetti({
    particleCount: 36,
    spread: 55,
    startVelocity: 18,
    gravity: 1.1,
    scalar: 0.75,
    ticks: 90,
    origin: {
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height / 2) / window.innerHeight,
    },
    colors: ['#7c3aed', '#a855f7', '#c084fc', '#ffffff', '#fbbf24'],
  });
}

export function HabitCard({ habit, index, onToggle, onDelete }: Props) {
  const done = habit.completions.includes(today());
  const streak = computeStreak(habit.completions);
  const [animating, setAnimating] = useState(false);
  const prevDone = useRef(done);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (done && !prevDone.current) {
      setAnimating(true);
      if (btnRef.current) burst(btnRef.current);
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
        'border',
        done
          ? 'border-violet-500/35 hover:border-violet-500/50'
          : 'border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.055] hover:border-white/[0.13]',
        animating ? 'animate-card-pulse' : '',
      ].join(' ')}
      style={{
        animationDelay: `${index * 60}ms`,
        ...(done ? {
          background: 'linear-gradient(135deg, rgba(109,40,217,0.09) 0%, rgba(139,92,246,0.05) 100%)',
        } : {}),
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          {/* Check button */}
          <button
            ref={btnRef}
            onClick={() => onToggle(habit.id)}
            className={[
              'relative flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center text-3xl',
              'overflow-hidden transition-colors duration-200',
              done
                ? 'shadow-[0_0_28px_rgba(139,92,246,0.55)]'
                : 'bg-white/[0.06] hover:bg-white/[0.11]',
              animating ? 'animate-check-pop' : '',
            ].join(' ')}
            style={done ? { background: 'linear-gradient(135deg, #7c3aed, #a855f7)' } : {}}
            aria-label={done ? 'Mark incomplete' : 'Mark complete'}
          >
            {/* Ripple */}
            {animating && (
              <span className="animate-ripple absolute inset-0 rounded-2xl bg-violet-300/40" />
            )}

            {done ? (
              <svg
                className={['w-6 h-6 text-white relative', animating ? 'animate-check-draw' : ''].join(' ')}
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
              <span className="relative">{habit.emoji}</span>
            )}
          </button>

          {/* Name + streak */}
          <div className="min-w-0">
            <p
              className={[
                'font-semibold text-base leading-tight truncate transition-colors duration-200',
                done ? 'text-white' : 'text-white/75',
              ].join(' ')}
            >
              {habit.name}
            </p>
            <StreakBadge streak={streak} />
          </div>
        </div>

        {/* Delete */}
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
