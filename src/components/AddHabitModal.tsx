import { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';

const SUGGESTED_EMOJIS = ['💪', '📚', '🧘', '🏃', '💧', '🥗', '😴', '✍️', '🎯', '🎸', '🌿', '🧠'];

interface Props {
  onAdd: (name: string, emoji: string) => void;
  onClose: () => void;
}

export function AddHabitModal({ onAdd, onClose }: Props) {
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('💪');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onAdd(trimmed, emoji);
    onClose();
  }

  function handleBackdrop(e: React.MouseEvent) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={handleBackdrop}
    >
      <div className="w-full max-w-sm bg-[#1a1a24] border border-white/10 rounded-2xl shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-5 pb-0">
          <h2 className="text-white font-semibold text-lg">New Habit</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 text-white/40 hover:text-white/80 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Emoji picker */}
          <div>
            <label className="block text-xs font-medium text-white/40 uppercase tracking-wider mb-2">
              Icon
            </label>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_EMOJIS.map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => setEmoji(e)}
                  className={[
                    'w-10 h-10 rounded-xl text-xl transition-all duration-150 active:scale-90',
                    emoji === e
                      ? 'bg-violet-500 shadow-[0_0_12px_rgba(139,92,246,0.4)] scale-110'
                      : 'bg-white/[0.06] hover:bg-white/[0.12]',
                  ].join(' ')}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          {/* Name input */}
          <div>
            <label className="block text-xs font-medium text-white/40 uppercase tracking-wider mb-2">
              Habit Name
            </label>
            <input
              ref={inputRef}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Morning run"
              maxLength={40}
              className={[
                'w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3',
                'text-white placeholder-white/20 text-sm',
                'focus:outline-none focus:border-violet-500/60 focus:bg-white/[0.08]',
                'transition-all duration-150',
              ].join(' ')}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!name.trim()}
            className={[
              'w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-[0.98]',
              name.trim()
                ? 'bg-violet-500 hover:bg-violet-400 text-white shadow-[0_0_20px_rgba(139,92,246,0.3)]'
                : 'bg-white/[0.06] text-white/20 cursor-not-allowed',
            ].join(' ')}
          >
            Add Habit
          </button>
        </form>
      </div>
    </div>
  );
}
