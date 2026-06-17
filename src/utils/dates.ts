export function today(): string {
  return new Date().toISOString().slice(0, 10);
}

export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

// Returns the last N days as YYYY-MM-DD strings, oldest first
export function lastNDays(n: number): string[] {
  const days: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(formatDate(d));
  }
  return days;
}

// Compute current streak: consecutive days ending today (or yesterday)
export function computeStreak(completions: string[]): number {
  if (completions.length === 0) return 0;
  const set = new Set(completions);
  let streak = 0;
  const d = new Date();

  // If today isn't done, start checking from yesterday
  if (!set.has(formatDate(d))) {
    d.setDate(d.getDate() - 1);
  }

  while (set.has(formatDate(d))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

export function getDayLabel(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 1);
}

export function formatWeekRange(): string {
  const days = getCurrentWeekDays();
  const fmt = (s: string) => new Date(s + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  return `${fmt(days[0])} – ${fmt(days[6])}`;
}

// Mon–Sun of the current ISO week as YYYY-MM-DD strings
export function getCurrentWeekDays(): string[] {
  const d = new Date();
  const day = d.getDay(); // 0 = Sun
  const monday = new Date(d);
  monday.setDate(d.getDate() - (day === 0 ? 6 : day - 1));
  monday.setHours(0, 0, 0, 0);
  return Array.from({ length: 7 }, (_, i) => {
    const dd = new Date(monday);
    dd.setDate(monday.getDate() + i);
    return formatDate(dd);
  });
}
