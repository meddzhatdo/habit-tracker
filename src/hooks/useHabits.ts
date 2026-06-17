import { useState, useEffect } from 'react';
import type { Habit } from '../types';
import { today } from '../utils/dates';

const STORAGE_KEY = 'habit-tracker-habits';

function load(): Habit[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function save(habits: Habit[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>(load);

  useEffect(() => {
    save(habits);
  }, [habits]);

  function addHabit(name: string, emoji: string) {
    const habit: Habit = {
      id: crypto.randomUUID(),
      name,
      emoji,
      createdAt: today(),
      completions: [],
    };
    setHabits((prev) => [...prev, habit]);
  }

  function toggleToday(id: string) {
    const t = today();
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const done = h.completions.includes(t);
        return {
          ...h,
          completions: done
            ? h.completions.filter((d) => d !== t)
            : [...h.completions, t],
        };
      })
    );
  }

  function deleteHabit(id: string) {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }

  return { habits, addHabit, toggleToday, deleteHabit };
}
