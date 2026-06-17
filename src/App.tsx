import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useHabits } from './hooks/useHabits';
import { HabitCard } from './components/HabitCard';
import { AddHabitModal } from './components/AddHabitModal';
import { today } from './utils/dates';

function App() {
  const { habits, addHabit, toggleToday, deleteHabit } = useHabits();
  const [showModal, setShowModal] = useState(false);

  const t = today();
  const completedToday = habits.filter((h) => h.completions.includes(t)).length;
  const total = habits.length;

  const dateLabel = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-svh bg-[#0f0f13] text-white">
      <div className="max-w-lg mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <p className="text-sm text-white/30 font-medium mb-1">{dateLabel}</p>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            {total === 0
              ? 'Your Habits'
              : completedToday === total
              ? 'All done! 🎉'
              : `${completedToday} of ${total} done`}
          </h1>
          {total > 0 && (
            <div className="mt-3 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
              <div
                className="h-full bg-violet-500 rounded-full transition-all duration-500 ease-out shadow-[0_0_8px_rgba(139,92,246,0.6)]"
                style={{ width: `${total ? (completedToday / total) * 100 : 0}%` }}
              />
            </div>
          )}
        </div>

        {/* Habit list */}
        {habits.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🌱</div>
            <p className="text-white/40 text-sm font-medium">No habits yet.</p>
            <p className="text-white/25 text-sm mt-1">Add your first one below.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {habits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                onToggle={toggleToday}
                onDelete={deleteHabit}
              />
            ))}
          </div>
        )}

        {/* Add button */}
        <button
          onClick={() => setShowModal(true)}
          className={[
            'mt-6 w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl',
            'border border-dashed border-white/[0.12] text-white/40 text-sm font-medium',
            'hover:border-violet-500/40 hover:text-violet-400 hover:bg-violet-500/5',
            'transition-all duration-200 active:scale-[0.98]',
          ].join(' ')}
        >
          <Plus size={16} />
          Add habit
        </button>
      </div>

      {showModal && (
        <AddHabitModal onAdd={addHabit} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}

export default App;
