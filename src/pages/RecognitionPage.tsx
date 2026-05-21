import { useState } from 'react';
import { Trophy, PlusCircle, X } from 'lucide-react';
import { RECOGNITIONS, USERS } from '../data';
import { getUserById } from '../data';
import { useAuth } from '../contexts/AuthContext';
import { formatDistanceToNow } from 'date-fns';
import ReactionBar from '../components/common/ReactionBar';
import CommentSection from '../components/common/CommentSection';
import toast from 'react-hot-toast';

const TYPE_CONFIG: Record<string, { label: string; color: string; icon: string }> = {
  'peer-appreciation': { label: 'Peer Appreciation', color: 'bg-brand-100 text-brand-700', icon: '👏' },
  achievement: { label: 'Achievement', color: 'bg-amber-100 text-amber-700', icon: '🏆' },
  spotlight: { label: 'Employee Spotlight', color: 'bg-purple-100 text-purple-700', icon: '💡' },
  'new-joinee': { label: 'Welcome', color: 'bg-emerald-100 text-emerald-700', icon: '🎊' },
  'work-anniversary': { label: 'Work Anniversary', color: 'bg-rose-100 text-rose-700', icon: '🎂' },
  birthday: { label: 'Birthday', color: 'bg-pink-100 text-pink-700', icon: '🎉' },
};

export default function RecognitionPage() {
  const { user } = useAuth();
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [showModal, setShowModal] = useState(false);

  const filtered = RECOGNITIONS.filter(r => r.approved && (typeFilter === 'all' || r.type === typeFilter));

  return (
    <div className="max-w-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-amber-100 rounded-xl flex items-center justify-center">
            <Trophy size={18} className="text-amber-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Recognition Wall</h1>
            <p className="text-slate-500 text-sm">Celebrate wins, appreciate teammates, and build culture</p>
          </div>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-1.5 hidden sm:flex">
          <PlusCircle size={15} />
          Appreciate
        </button>
      </div>

      {/* Type filters */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {['all', ...Object.keys(TYPE_CONFIG)].map(t => (
          <button
            key={t}
            onClick={() => setTypeFilter(t)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap flex-shrink-0 transition-colors ${typeFilter === t ? 'bg-brand-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
          >
            {t === 'all' ? '🌟 All' : `${TYPE_CONFIG[t].icon} ${TYPE_CONFIG[t].label}`}
          </button>
        ))}
      </div>

      {/* Mobile appreciate button */}
      <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-1.5 w-full sm:hidden justify-center">
        <PlusCircle size={15} />
        Give Appreciation
      </button>

      {/* Recognition cards */}
      <div className="space-y-4">
        {filtered.map(r => {
          const to = getUserById(r.toId);
          const from = r.fromId ? getUserById(r.fromId) : null;
          const cfg = TYPE_CONFIG[r.type] || TYPE_CONFIG['peer-appreciation'];

          return (
            <div key={r.id} className="card overflow-hidden">
              {/* Card header band */}
              <div className={`h-1 w-full ${
                r.type === 'achievement' ? 'bg-gradient-to-r from-amber-400 to-orange-500' :
                r.type === 'new-joinee' ? 'bg-gradient-to-r from-emerald-400 to-teal-500' :
                r.type === 'work-anniversary' ? 'bg-gradient-to-r from-rose-400 to-pink-500' :
                r.type === 'spotlight' ? 'bg-gradient-to-r from-purple-400 to-brand-500' :
                'bg-gradient-to-r from-brand-400 to-brand-600'
              }`} />
              <div className="p-4">
                {/* Top row */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="relative">
                      <img src={to?.avatar} alt={to?.name} className="w-12 h-12 rounded-full border-2 border-white shadow-sm" />
                      <span className="absolute -bottom-1 -right-1 text-lg">{cfg.icon}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{to?.name}</p>
                      <p className="text-xs text-slate-500">{to?.designation}</p>
                    </div>
                  </div>
                  <span className={`badge ${cfg.color} flex-shrink-0`}>{cfg.label}</span>
                </div>

                {/* Content */}
                <h3 className="font-semibold text-slate-800 mb-1.5 text-sm">{r.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{r.message}</p>

                {/* From */}
                {from && (
                  <div className="flex items-center gap-1.5 mt-2.5 text-xs text-slate-400">
                    <img src={from.avatar} alt={from.name} className="w-4 h-4 rounded-full" />
                    <span>Appreciated by <span className="font-medium text-slate-600">{from.name}</span></span>
                    <span>·</span>
                    <span>{formatDistanceToNow(new Date(r.publishedAt), { addSuffix: true })}</span>
                  </div>
                )}

                {!from && (
                  <p className="text-xs text-slate-400 mt-2">{formatDistanceToNow(new Date(r.publishedAt), { addSuffix: true })}</p>
                )}

                {/* Reactions */}
                <div className="mt-3">
                  <ReactionBar reactions={r.reactions} />
                </div>

                {/* Comments */}
                {r.comments.length > 0 && (
                  <CommentSection comments={r.comments} />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Appreciation modal */}
      {showModal && (
        <AppreciationModal onClose={() => setShowModal(false)} fromUser={user} />
      )}
    </div>
  );
}

function AppreciationModal({ onClose, fromUser }: { onClose: () => void; fromUser: any }) {
  const [toId, setToId] = useState('');
  const [message, setMessage] = useState('');
  const [title, setTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!toId || !message || !title) return;
    toast.success('Your appreciation has been submitted for review! 🎉');
    onClose();
  };

  const recipients = USERS.filter(u => u.id !== fromUser?.id);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-slide-up">
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <h2 className="font-semibold text-slate-800">Give Appreciation 👏</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X size={18} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Who are you appreciating?</label>
            <select value={toId} onChange={e => setToId(e.target.value)} className="input text-sm" required>
              <option value="">Select a teammate...</option>
              {recipients.map(u => (
                <option key={u.id} value={u.id}>{u.name} — {u.designation}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Give it a title</label>
            <input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Above & Beyond — Sprint delivery" className="input text-sm" required />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Your appreciation message</label>
            <textarea
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Tell the team what they did and why it matters..."
              rows={4}
              className="input text-sm resize-none"
              required
            />
            <p className="text-xs text-slate-400 mt-1">{message.length}/500 characters. Be specific — it means more!</p>
          </div>
          <div className="bg-amber-50 rounded-lg p-3 text-xs text-amber-700">
            📋 Your appreciation will be reviewed by HR before publishing.
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" disabled={!toId || !message || !title} className="btn-primary flex-1">Submit Appreciation</button>
          </div>
        </form>
      </div>
    </div>
  );
}
