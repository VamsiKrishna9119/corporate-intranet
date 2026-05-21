import { useState } from 'react';
import { Megaphone, Pin, Search, SlidersHorizontal } from 'lucide-react';
import { ANNOUNCEMENTS } from '../data';
import { getUserById } from '../data';
import { formatDistanceToNow } from 'date-fns';
import ReactionBar from '../components/common/ReactionBar';
import CommentSection from '../components/common/CommentSection';

const CATEGORIES = ['all', 'company', 'policy', 'event', 'achievement', 'urgent'] as const;

const catIcons: Record<string, string> = {
  company: '🏢', policy: '📋', event: '🎯', achievement: '🏆', urgent: '⚠️',
};

export default function AnnouncementsPage() {
  const [category, setCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('a1');

  const filtered = ANNOUNCEMENTS.filter(a => {
    const matchCat = category === 'all' || a.category === category;
    const matchSearch = !search || a.title.toLowerCase().includes(search.toLowerCase()) || a.content.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const pinned = filtered.filter(a => a.pinned);
  const regular = filtered.filter(a => !a.pinned);

  return (
    <div className="max-w-3xl space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-rose-100 rounded-xl flex items-center justify-center">
          <Megaphone size={18} className="text-rose-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900">Announcements</h1>
          <p className="text-slate-500 text-sm">Company news, policies, and important updates</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search announcements..."
            className="input pl-8 text-sm"
          />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <SlidersHorizontal size={14} className="text-slate-400 flex-shrink-0" />
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors flex-shrink-0 ${category === c ? 'bg-brand-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            >
              {c === 'all' ? 'All' : `${catIcons[c]} ${c.charAt(0).toUpperCase() + c.slice(1)}`}
            </button>
          ))}
        </div>
      </div>

      {/* Pinned */}
      {pinned.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Pin size={12} /> Pinned
          </h2>
          {pinned.map(a => <AnnouncementCard key={a.id} announcement={a} expanded={expandedId === a.id} onToggle={() => setExpandedId(expandedId === a.id ? null : a.id)} />)}
        </div>
      )}

      {/* Regular */}
      <div className="space-y-3">
        {regular.length > 0 && pinned.length > 0 && (
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">All Updates</h2>
        )}
        {regular.map(a => <AnnouncementCard key={a.id} announcement={a} expanded={expandedId === a.id} onToggle={() => setExpandedId(expandedId === a.id ? null : a.id)} />)}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-400">
            <Megaphone size={32} className="mx-auto mb-2 opacity-30" />
            <p className="text-sm">No announcements found</p>
          </div>
        )}
      </div>
    </div>
  );
}

function AnnouncementCard({ announcement: a, expanded, onToggle }: { announcement: typeof ANNOUNCEMENTS[0]; expanded: boolean; onToggle: () => void }) {
  const author = getUserById(a.authorId);
  const totalReactions = a.reactions.reduce((s, r) => s + r.userIds.length, 0);

  const catColors: Record<string, string> = {
    company: 'bg-brand-100 text-brand-700',
    policy: 'bg-purple-100 text-purple-700',
    event: 'bg-teal-100 text-teal-700',
    achievement: 'bg-amber-100 text-amber-700',
    urgent: 'bg-rose-100 text-rose-700',
  };

  return (
    <div className={`card overflow-hidden ${a.pinned ? 'border-brand-200' : ''}`}>
      {/* Header */}
      <div className="p-4 cursor-pointer" onClick={onToggle}>
        <div className="flex items-start gap-3">
          <img src={author?.avatar} alt={author?.name} className="w-9 h-9 rounded-full flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-slate-800 text-sm leading-snug">{a.title}</h3>
              <span className={`badge flex-shrink-0 ${catColors[a.category]}`}>
                {a.category}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-1 text-xs text-slate-400 flex-wrap">
              <span className="font-medium text-slate-500">{author?.name}</span>
              <span>·</span>
              <span>{formatDistanceToNow(new Date(a.publishedAt), { addSuffix: true })}</span>
              {a.tags.map(t => <span key={t} className="tag">{t}</span>)}
            </div>
          </div>
        </div>

        <p className={`text-sm text-slate-600 mt-2 leading-relaxed ${expanded ? '' : 'line-clamp-2'}`}>
          {a.content.split('\n')[0]}
        </p>

        {!expanded && a.content.length > 100 && (
          <button className="text-xs text-brand-600 mt-1 hover:underline">Read more</button>
        )}
      </div>

      {/* Expanded body */}
      {expanded && (
        <div className="px-4 pb-2">
          <div className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
            {a.content}
          </div>
          {a.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {a.tags.map(t => <span key={t} className="tag">#{t}</span>)}
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="px-4 pb-4">
        <div className="flex items-center justify-between flex-wrap gap-2 mt-2">
          <ReactionBar reactions={a.reactions} />
          <span className="text-xs text-slate-400">{a.comments.length} comments · {totalReactions} reactions</span>
        </div>
        {expanded && <CommentSection comments={a.comments} />}
      </div>
    </div>
  );
}
