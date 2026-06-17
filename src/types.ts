export interface Habit {
  id: string;
  name: string;
  emoji: string;
  createdAt: string; // ISO date string
  completions: string[]; // array of YYYY-MM-DD strings
}
