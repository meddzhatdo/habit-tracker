const QUOTES = [
  'Small steps, compounded daily.',
  'Consistency beats perfection.',
  'Every streak starts with one day.',
  'Show up. That\'s the whole secret.',
  'Progress, not perfection.',
  'Build the life you want, one habit at a time.',
  'The best time to start was yesterday. The second best is now.',
  'Your future self is watching.',
  'Discipline is just choosing your future over your present.',
  'One percent better every day.',
  'Don\'t break the chain.',
  'You don\'t rise to the level of your goals — you fall to the level of your systems.',
  'Motivation gets you started. Habit keeps you going.',
  'Small habits, remarkable results.',
  'Do it for who you\'ll be.',
  'The secret is there is no secret. Just show up.',
  'Make it easy to do the right thing.',
  'Identity drives habits. Act like the person you want to become.',
  'Repetition makes it real.',
  'A year from now you\'ll wish you started today.',
  'Good things take time. Start anyway.',
  'The only bad workout is the one that didn\'t happen.',
  'Sunrise, checklist, repeat.',
  'What you do daily defines who you are.',
  'Habits are votes for your future self.',
  'Hard days build the best streaks.',
  'Start small. Stay consistent. Go far.',
  'You are one decision away from a better day.',
  'Less thinking, more doing.',
  'Done is better than perfect.',
  'Earn the check.',
];

export function getDailyQuote(): string {
  const now = new Date();
  const dayOfYear = Math.floor(
    (now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000
  );
  return QUOTES[dayOfYear % QUOTES.length];
}
