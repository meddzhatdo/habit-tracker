import { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';

const EMOJI_OPTIONS = [
  '💪', '🏃', '🧘', '🚴', '🏋️', '⚽',
  '📚', '✍️', '🎯', '🧠', '💡', '🎸',
  '💧', '🥗', '😴', '🌿', '☀️', '🧹',
  '❤️', '🙏', '🎨', '🌍', '💻', '🐾',
];

interface Props {
  onAdd: (name: string, emoji: string) => void;
  onClose: () => void;
}

export function AddHabitModal({ onAdd, onClose }: Props) {
  const [name, setName] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('💪');
  const [customEmoji, setCustomEmoji] = useState('');
  const nameRef = useRef<HTMLInputElement>(null);

  const activeEmoji = customEmoji.trim() || selectedEmoji;

  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  // Escape to close
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onAdd(trimmed, activeEmoji);
    onClose();
  }

  function handleBackdrop(e: React.MouseEvent) {
    if (e.target === e.currentTarget) onClose();
  }

  function handleCustomEmoji(e: React.ChangeEvent<HTMLInputElement>) {
    // Keep only the last character typed (emoji can be multi-codepoint)
    const val = e.target.value;
    setCustomEmoji(val ? [...val].at(-1)! : '');
  }

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={handleBackdrop}
    >
      <div className="animate-modal-in w-full max-w-sm bg-[#1a1a24] border border-white/10 rounded-2xl shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-1">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{activeEmoji}</span>
            <h2 className="text-white font-semibold text-lg">New Habit</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 text-white/40 hover:text-white/80 transition-colors"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-5">
          {/* Emoji grid */}
          <div>
            <label className="block text-xs font-semibold text-white/30 uppercase tracking-wider mb-3">
              Pick an emoji
            </label>
            <div className="grid grid-cols-6 gap-2">
              {EMOJI_OPTIONS.map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => { setSelectedEmoji(e); setCustomEmoji(''); }}
                  className={[
                    'aspect-square rounded-xl text-xl flex items-center justify-center',
                    'transition-all duration-150 active:scale-90',
                    activeEmoji === e && !customEmoji
                      ? 'bg-violet-500 shadow-[0_0_12px_rgba(139,92,246,0.45)] scale-110'
                      : 'bg-white/[0.06] hover:bg-white/[0.12]',
                  ].join(' ')}
                >
                  {e}
                </button>
              ))}
            </div>
            {/* Custom emoji input */}
            <div className="flex items-center gap-2 mt-3">
              <span className="text-xs text-white/25 shrink-0">or type any</span>
              <input
                type="text"
                value={customEmoji}
                onChange={handleCustomEmoji}
                placeholder="🦊"
                className="w-14 text-center bg-white/[0.06] border border-white/10 rounded-lg py-1.5 text-lg focus:outline-none focus:border-violet-500/50 transition-colors"
              />
            </div>
          </div>

          {/* Name input */}
          <div>
            <label className="block text-xs font-semibold text-white/30 uppercase tracking-wider mb-3">
              Habit name
            </label>
            <input
              ref={nameRef}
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

          {/* Save */}
          <button
            type="submit"
            disabled={!name.trim()}
            className={[
              'w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-[0.98]',
              name.trim()
                ? 'text-white shadow-[0_0_20px_rgba(109,40,217,0.35)]'
                : 'bg-white/[0.06] text-white/20 cursor-not-allowed',
            ].join(' ')}
            style={name.trim() ? {
              background: 'linear-gradient(135deg, #6d28d9, #9333ea)',
            } : {}}
          >
            Save habit
          </button>
        </form>
      </div>
    </div>
  );
}
