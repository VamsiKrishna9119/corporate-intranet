import { useState } from 'react';
import type { Reaction } from '../../types';
import { useAuth } from '../../contexts/AuthContext';

interface Props {
  reactions: Reaction[];
  onReact?: (emoji: string) => void;
}

const QUICK_REACTIONS = [
  { emoji: '👍', label: 'Like' },
  { emoji: '❤️', label: 'Love' },
  { emoji: '🎉', label: 'Celebrate' },
  { emoji: '🔥', label: 'Fire' },
  { emoji: '👏', label: 'Clap' },
];

export default function ReactionBar({ reactions, onReact }: Props) {
  const { user } = useAuth();
  const [showPicker, setShowPicker] = useState(false);

  const merged = [...reactions];
  const hasReacted = (emoji: string) => merged.find(r => r.emoji === emoji)?.userIds.includes(user?.id || '') || false;

  const topReactions = merged.filter(r => r.userIds.length > 0).sort((a, b) => b.userIds.length - a.userIds.length).slice(0, 4);

  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {topReactions.map(r => (
        <button
          key={r.emoji}
          onClick={() => onReact?.(r.emoji)}
          className={`reaction-btn ${hasReacted(r.emoji) ? 'active' : ''}`}
          title={r.label}
        >
          <span>{r.emoji}</span>
          <span className="text-slate-500">{r.userIds.length}</span>
        </button>
      ))}

      <div className="relative">
        <button
          onClick={() => setShowPicker(!showPicker)}
          className="reaction-btn text-slate-400 hover:text-slate-600"
        >
          <span>+</span>
        </button>
        {showPicker && (
          <div className="absolute bottom-full mb-1 left-0 bg-white rounded-xl shadow-xl border border-slate-100 p-2 flex gap-1 z-20">
            {QUICK_REACTIONS.map(r => (
              <button
                key={r.emoji}
                onClick={() => { onReact?.(r.emoji); setShowPicker(false); }}
                className="text-xl hover:scale-125 transition-transform p-1 rounded"
                title={r.label}
              >
                {r.emoji}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
