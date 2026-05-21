import { useState } from 'react';
import type { Comment } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { getUserById } from '../../data';
import { formatDistanceToNow } from 'date-fns';
import { Heart, MessageCircle, Send } from 'lucide-react';

interface Props {
  comments: Comment[];
  onAdd?: (text: string) => void;
}

export default function CommentSection({ comments, onAdd }: Props) {
  const { user } = useAuth();
  const [text, setText] = useState('');
  const [expanded, setExpanded] = useState(false);

  const visible = expanded ? comments : comments.slice(0, 2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd?.(text.trim());
    setText('');
  };

  return (
    <div className="border-t border-slate-100 pt-3 mt-3">
      {comments.length > 2 && !expanded && (
        <button
          onClick={() => setExpanded(true)}
          className="text-xs text-brand-600 hover:underline mb-2 flex items-center gap-1"
        >
          <MessageCircle size={12} />
          View all {comments.length} comments
        </button>
      )}

      <div className="space-y-2.5">
        {visible.map(c => {
          const author = getUserById(c.authorId);
          return (
            <div key={c.id} className="flex items-start gap-2">
              <img src={author?.avatar} alt={author?.name} className="w-6 h-6 rounded-full flex-shrink-0" />
              <div className="flex-1 bg-slate-50 rounded-lg px-3 py-1.5">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xs font-semibold text-slate-700">{author?.name}</span>
                  <span className="text-[10px] text-slate-400">
                    {formatDistanceToNow(new Date(c.createdAt), { addSuffix: true })}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5">{c.content}</p>
              </div>
              <button className="flex items-center gap-1 text-slate-400 hover:text-rose-500 text-xs mt-1.5">
                <Heart size={11} />
                {c.likes.length > 0 && <span>{c.likes.length}</span>}
              </button>
            </div>
          );
        })}
      </div>

      {/* Add comment */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2 mt-2.5">
        <img src={user?.avatar} alt={user?.name} className="w-6 h-6 rounded-full flex-shrink-0" />
        <div className="flex-1 flex items-center bg-slate-100 rounded-full px-3 py-1.5 gap-2">
          <input
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Write a comment..."
            className="flex-1 bg-transparent text-xs outline-none text-slate-700 placeholder-slate-400"
          />
          {text && (
            <button type="submit" className="text-brand-600 hover:text-brand-700 flex-shrink-0">
              <Send size={13} />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
