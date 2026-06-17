import type { CSSProperties } from 'react';

interface Tier {
  emoji: string;
  textStyle: CSSProperties;
  badge: string | null;
  badgeStyle: CSSProperties | null;
}

function getTier(streak: number): Tier {
  if (streak >= 100) return {
    emoji: '💎',
    textStyle: {
      background: 'linear-gradient(90deg, #67e8f9, #818cf8)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
    badge: 'Legend',
    badgeStyle: {
      background: 'linear-gradient(90deg, #0891b2, #4f46e5)',
      boxShadow: '0 0 12px rgba(6,182,212,0.35)',
    },
  };

  if (streak >= 30) return {
    emoji: '⚡',
    textStyle: {
      background: 'linear-gradient(90deg, #fde68a, #fbbf24)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
    badge: 'On a roll',
    badgeStyle: {
      background: 'linear-gradient(90deg, #b45309, #d97706)',
      boxShadow: '0 0 10px rgba(217,119,6,0.35)',
    },
  };

  if (streak >= 7) return {
    emoji: '🔥',
    textStyle: { color: '#fb923c' },
    badge: 'Hot streak',
    badgeStyle: {
      background: 'linear-gradient(90deg, #c2410c, #ea580c)',
      boxShadow: '0 0 8px rgba(234,88,12,0.3)',
    },
  };

  return {
    emoji: '🔥',
    textStyle: { color: 'rgba(251,191,36,0.8)' },
    badge: null,
    badgeStyle: null,
  };
}

interface Props {
  streak: number;
}

export function StreakBadge({ streak }: Props) {
  if (streak === 0) {
    return (
      <p className="text-xs text-white/20 mt-1.5">Start your streak today</p>
    );
  }

  const { emoji, textStyle, badge, badgeStyle } = getTier(streak);

  return (
    <div className="flex items-center gap-2 mt-1.5">
      <span className="text-xs font-bold" style={textStyle}>
        {emoji} {streak} {streak === 1 ? 'day' : 'days'}
      </span>
      {badge && badgeStyle && (
        <span
          className="text-[10px] font-semibold text-white/90 px-2 py-0.5 rounded-full"
          style={badgeStyle}
        >
          {badge}
        </span>
      )}
    </div>
  );
}
