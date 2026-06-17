import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useHabits } from './hooks/useHabits';
import { HabitCard } from './components/HabitCard';
import { AddHabitModal } from './components/AddHabitModal';
import { WeeklyOverview } from './components/WeeklyOverview';
import { today, formatWeekRange } from './utils/dates';
import { getDailyQuote } from './utils/quotes';

type View = 'today' | 'week';

function App() {
  const { habits, addHabit, toggleToday, deleteHabit } = useHabits();
  const [showModal, setShowModal] = useState(false);
  const [view, setView] = useState<View>('today');

  const t = today();
  const completedToday = habits.filter((h) => h.completions.includes(t)).length;
  const total = habits.length;
  const allDone = total > 0 && completedToday === total;

  const dateLabel = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-svh bg-[#0f0f13] text-white relative overflow-hidden">
      {/* Ambient top glow */}
      <div
        className="absolute inset-x-0 top-0 h-96 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% -20%, rgba(139,92,246,0.14) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-lg mx-auto px-5 py-10">
        {/* Header */}
        <div className="mb-6">
          <p className="text-sm text-white/30 font-medium mb-1.5 tracking-wide">{dateLabel}</p>
          <h1 className="text-[2rem] font-bold tracking-tight text-white leading-none">
            {view === 'week'
              ? 'This Week'
              : total === 0
              ? 'Your Habits'
              : allDone
              ? 'All done! 🎉'
              : `${completedToday} of ${total} done`}
          </h1>
          {view === 'week' && (
            <p className="text-sm text-white/30 font-medium mt-1">{formatWeekRange()}</p>
          )}
          {view === 'today' && (
            <p className="text-sm text-white/30 mt-1.5 italic">{getDailyQuote()}</p>
          )}
          {view === 'today' && total > 0 && (
            <div className="mt-4 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{
                  width: `${(completedToday / total) * 100}%`,
                  background: allDone
                    ? 'linear-gradient(90deg, #7c3aed, #c026d3)'
                    : 'linear-gradient(90deg, #7c3aed, #a855f7)',
                  boxShadow: '0 0 12px rgba(139,92,246,0.6)',
                }}
              />
            </div>
          )}
        </div>

        {/* Tab toggle */}
        <div className="relative flex bg-white/[0.05] rounded-2xl p-1 mb-8">
          {/* Sliding pill indicator */}
          <div
            className="absolute inset-y-1 rounded-xl transition-all duration-300 ease-[cubic-bezier(0.34,1.2,0.64,1)]"
            style={{
              left:  view === 'today' ? '4px' : 'calc(50%)',
              right: view === 'today' ? 'calc(50%)' : '4px',
              background: 'linear-gradient(135deg, rgba(109,40,217,0.7), rgba(147,51,234,0.7))',
              boxShadow: '0 0 12px rgba(109,40,217,0.3)',
            }}
          />
          <button
            onClick={() => setView('today')}
            className={[
              'relative flex-1 py-2 text-sm font-semibold rounded-xl z-10',
              'transition-colors duration-200',
              view === 'today' ? 'text-white' : 'text-white/35 hover:text-white/60',
            ].join(' ')}
          >
            Today
          </button>
          <button
            onClick={() => setView('week')}
            className={[
              'relative flex-1 py-2 text-sm font-semibold rounded-xl z-10',
              'transition-colors duration-200',
              view === 'week' ? 'text-white' : 'text-white/35 hover:text-white/60',
            ].join(' ')}
          >
            Week
          </button>
        </div>

        {/* Animated content */}
        <div
          key={view}
          className={view === 'week' ? 'animate-view-from-right' : 'animate-view-from-left'}
        >
          {view === 'today' ? (
            <>
              {habits.length === 0 ? (
                <div className="text-center py-20">
                  <div className="text-5xl mb-4">🌱</div>
                  <p className="text-white/40 text-sm font-medium">No habits yet.</p>
                  <p className="text-white/20 text-sm mt-1">Add your first one below.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {habits.map((habit, i) => (
                    <HabitCard
                      key={habit.id}
                      habit={habit}
                      index={i}
                      onToggle={toggleToday}
                      onDelete={deleteHabit}
                    />
                  ))}
                </div>
              )}

              <button
                onClick={() => setShowModal(true)}
                className="mt-6 w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl font-semibold text-sm text-white transition-all duration-200 active:scale-[0.97]"
                style={{
                  background: 'linear-gradient(135deg, #6d28d9, #9333ea)',
                  boxShadow: '0 0 24px rgba(109,40,217,0.35), inset 0 1px 0 rgba(255,255,255,0.1)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.boxShadow =
                    '0 0 36px rgba(109,40,217,0.5), inset 0 1px 0 rgba(255,255,255,0.15)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.boxShadow =
                    '0 0 24px rgba(109,40,217,0.35), inset 0 1px 0 rgba(255,255,255,0.1)';
                }}
              >
                <Plus size={17} strokeWidth={2.5} />
                Add habit
              </button>
            </>
          ) : (
            <WeeklyOverview habits={habits} />
          )}
        </div>
      </div>

      {showModal && (
        <AddHabitModal onAdd={addHabit} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}

export default App;
