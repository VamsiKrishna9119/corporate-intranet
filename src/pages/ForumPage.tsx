import { useState } from 'react';
import { MessageSquare, ThumbsUp, ThumbsDown, CheckCircle2, Pin, PlusCircle, X, Eye } from 'lucide-react';
import { FORUM_POSTS } from '../data';
import { getUserById } from '../data';
import { useAuth } from '../contexts/AuthContext';
import { formatDistanceToNow } from 'date-fns';
import toast from 'react-hot-toast';

const CATEGORIES = ['all', 'general', 'technical', 'culture', 'ideas', 'announcements', 'help'] as const;
const CAT_COLORS: Record<string, string> = {
  general: 'bg-slate-100 text-slate-700',
  technical: 'bg-blue-100 text-blue-700',
  culture: 'bg-pink-100 text-pink-700',
  ideas: 'bg-amber-100 text-amber-700',
  announcements: 'bg-brand-100 text-brand-700',
  help: 'bg-emerald-100 text-emerald-700',
};
const CAT_ICONS: Record<string, string> = {
  general: '💬', technical: '⚙️', culture: '🌟', ideas: '💡', announcements: '📢', help: '🆘',
};

export default function ForumPage() {
  const { user } = useAuth();
  const [category, setCategory] = useState<string>('all');
  const [sort, setSort] = useState<'latest' | 'popular' | 'unanswered'>('latest');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showNewPost, setShowNewPost] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState('general');
  const [newTags, setNewTags] = useState('');
  const [votes, setVotes] = useState<Record<string, 'up' | 'down' | null>>({});

  const filtered = FORUM_POSTS.filter(p => category === 'all' || p.category === category);
  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'popular') return b.votes.up.length - a.votes.up.length;
    if (sort === 'unanswered') return a.comments.length - b.comments.length;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
  const pinned = sorted.filter(p => p.pinned);
  const regular = sorted.filter(p => !p.pinned);

  const handleVote = (postId: string, dir: 'up' | 'down') => {
    setVotes(prev => {
      const current = prev[postId];
      return { ...prev, [postId]: current === dir ? null : dir };
    });
    toast.success(dir === 'up' ? '👍 Upvoted' : '👎 Downvoted');
  };

  const handleNewPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;
    toast.success('Post published to the forum! 🎉');
    setShowNewPost(false);
    setNewTitle(''); setNewContent(''); setNewTags('');
  };

  const stats = {
    total: FORUM_POSTS.length,
    solved: FORUM_POSTS.filter(p => p.solved).length,
    activeToday: 4,
    totalViews: FORUM_POSTS.reduce((s, p) => s + p.views, 0),
  };

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-violet-100 rounded-xl flex items-center justify-center">
            <MessageSquare size={18} className="text-violet-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Community Forum</h1>
            <p className="text-slate-500 text-sm">Ask questions, share ideas, and learn together</p>
          </div>
        </div>
        <button onClick={() => setShowNewPost(true)} className="btn-primary flex items-center gap-1.5 hidden sm:flex">
          <PlusCircle size={15} />
          New Post
        </button>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Posts', value: stats.total, color: 'text-brand-600' },
          { label: 'Solved', value: stats.solved, color: 'text-emerald-600' },
          { label: 'Active Today', value: stats.activeToday, color: 'text-amber-600' },
          { label: 'Total Views', value: stats.totalViews, color: 'text-slate-700' },
        ].map(s => (
          <div key={s.label} className="card p-3 text-center">
            <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Mobile new post button */}
      <button onClick={() => setShowNewPost(true)} className="btn-primary w-full flex items-center justify-center gap-1.5 sm:hidden">
        <PlusCircle size={15} /> New Post
      </button>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex gap-1.5 overflow-x-auto pb-1 flex-1">
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap flex-shrink-0 transition-colors ${category === c ? 'bg-brand-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            >
              {c === 'all' ? '🌐 All' : `${CAT_ICONS[c]} ${c.charAt(0).toUpperCase() + c.slice(1)}`}
            </button>
          ))}
        </div>
        <div className="flex gap-1 bg-slate-100 p-1 rounded-lg flex-shrink-0">
          {(['latest', 'popular', 'unanswered'] as const).map(s => (
            <button key={s} onClick={() => setSort(s)} className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${sort === s ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500'}`}>
              {s === 'latest' ? '🕐 Latest' : s === 'popular' ? '🔥 Popular' : '❓ Unanswered'}
            </button>
          ))}
        </div>
      </div>

      {/* Pinned posts */}
      {pinned.length > 0 && category === 'all' && (
        <div className="space-y-3">
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Pin size={12} /> Pinned
          </h2>
          {pinned.map(post => <PostCard key={post.id} post={post} expanded={expandedId === post.id} onToggle={() => setExpandedId(expandedId === post.id ? null : post.id)} userVote={votes[post.id] ?? null} onVote={handleVote} currentUserId={user?.id || ''} />)}
        </div>
      )}

      {/* Regular posts */}
      <div className="space-y-3">
        {regular.map(post => <PostCard key={post.id} post={post} expanded={expandedId === post.id} onToggle={() => setExpandedId(expandedId === post.id ? null : post.id)} userVote={votes[post.id] ?? null} onVote={handleVote} currentUserId={user?.id || ''} />)}
        {sorted.length === 0 && (
          <div className="text-center py-12 text-slate-400">
            <MessageSquare size={32} className="mx-auto mb-2 opacity-30" />
            <p className="text-sm">No posts in this category yet. Be the first to post!</p>
          </div>
        )}
      </div>

      {/* New post modal */}
      {showNewPost && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl animate-slide-up max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <h2 className="font-semibold text-slate-800">Start a Discussion</h2>
              <button onClick={() => setShowNewPost(false)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleNewPost} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Category</label>
                <div className="flex gap-1.5 flex-wrap">
                  {(Object.keys(CAT_ICONS)).map(c => (
                    <button
                      type="button"
                      key={c}
                      onClick={() => setNewCategory(c)}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${newCategory === c ? 'bg-brand-600 text-white' : `${CAT_COLORS[c]}`}`}
                    >
                      {CAT_ICONS[c]} {c}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Title *</label>
                <input value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="What's your question or topic?" className="input text-sm" required />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Content *</label>
                <textarea value={newContent} onChange={e => setNewContent(e.target.value)} placeholder="Describe your question, idea, or topic in detail..." rows={5} className="input text-sm resize-none" required />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Tags (comma separated)</label>
                <input value={newTags} onChange={e => setNewTags(e.target.value)} placeholder="e.g. react, performance, frontend" className="input text-sm" />
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setShowNewPost(false)} className="btn-secondary flex-1">Cancel</button>
                <button type="submit" disabled={!newTitle || !newContent} className="btn-primary flex-1">Publish Post</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

interface PostCardProps {
  post: typeof FORUM_POSTS[0];
  expanded: boolean;
  onToggle: () => void;
  userVote: 'up' | 'down' | null;
  onVote: (id: string, dir: 'up' | 'down') => void;
  currentUserId: string;
}

function PostCard({ post, expanded, onToggle, userVote, onVote, currentUserId }: PostCardProps) {
  const author = getUserById(post.authorId);
  const voteCount = post.votes.up.length + (userVote === 'up' ? 1 : 0) - (userVote === 'down' ? 1 : 0);

  return (
    <div className={`card overflow-hidden transition-all ${post.pinned ? 'border-brand-200' : ''} ${post.solved ? 'border-l-4 border-l-emerald-400' : ''}`}>
      <div className="p-4 flex items-start gap-3">
        {/* Vote column */}
        <div className="flex flex-col items-center gap-0.5 flex-shrink-0 pt-0.5">
          <button
            onClick={() => onVote(post.id, 'up')}
            className={`p-1 rounded transition-colors ${userVote === 'up' ? 'text-emerald-600' : 'text-slate-300 hover:text-emerald-500'}`}
          >
            <ThumbsUp size={14} />
          </button>
          <span className={`text-sm font-bold ${voteCount > 0 ? 'text-emerald-600' : voteCount < 0 ? 'text-rose-500' : 'text-slate-400'}`}>
            {voteCount}
          </span>
          <button
            onClick={() => onVote(post.id, 'down')}
            className={`p-1 rounded transition-colors ${userVote === 'down' ? 'text-rose-500' : 'text-slate-300 hover:text-rose-400'}`}
          >
            <ThumbsDown size={14} />
          </button>
        </div>

        <div className="flex-1 min-w-0">
          {/* Header badges */}
          <div className="flex items-center gap-1.5 mb-1.5 flex-wrap">
            {post.pinned && <Pin size={12} className="text-brand-500" />}
            {post.solved && (
              <span className="flex items-center gap-1 text-xs text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                <CheckCircle2 size={11} /> Solved
              </span>
            )}
            <span className={`badge text-xs ${CAT_COLORS[post.category]}`}>{CAT_ICONS[post.category]} {post.category}</span>
          </div>

          {/* Title */}
          <h3
            className="font-semibold text-slate-800 text-sm cursor-pointer hover:text-brand-600 transition-colors leading-snug"
            onClick={onToggle}
          >
            {post.title}
          </h3>

          {/* Content preview / full */}
          <p className={`text-xs text-slate-600 mt-1 leading-relaxed ${expanded ? 'whitespace-pre-line' : 'line-clamp-2'}`}>
            {post.content}
          </p>
          {!expanded && (
            <button onClick={onToggle} className="text-xs text-brand-600 hover:underline mt-0.5">
              Read full post
            </button>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mt-2">
            {post.tags.map(t => <span key={t} className="tag text-[10px]">#{t}</span>)}
          </div>

          {/* Meta */}
          <div className="flex items-center gap-3 mt-2 text-xs text-slate-400 flex-wrap">
            <div className="flex items-center gap-1.5">
              <img src={author?.avatar} alt={author?.name} className="w-4 h-4 rounded-full" />
              <span className="font-medium text-slate-500">{author?.name}</span>
            </div>
            <span>{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</span>
            <span className="flex items-center gap-1"><Eye size={11} />{post.views}</span>
            <span className="flex items-center gap-1"><MessageSquare size={11} />{post.comments.length} replies</span>
          </div>
        </div>

        {/* Reply count badge */}
        <div className="flex-shrink-0 text-center hidden sm:block">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${post.comments.length > 0 ? 'bg-brand-50 text-brand-600' : 'bg-slate-50 text-slate-300'}`}>
            {post.comments.length}
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5">replies</p>
        </div>
      </div>

      {/* Expanded replies */}
      {expanded && post.comments.length > 0 && (
        <div className="border-t border-slate-100 bg-slate-50/50 px-4 py-3">
          <div className="space-y-3">
            {post.comments.map(c => {
              const cAuthor = getUserById(c.authorId);
              const isCurrentUser = c.authorId === currentUserId;
              return (
                <div key={c.id} className="flex items-start gap-2.5">
                  <img src={cAuthor?.avatar} alt={cAuthor?.name} className="w-7 h-7 rounded-full flex-shrink-0" />
                  <div className={`flex-1 rounded-xl px-3 py-2 ${isCurrentUser ? 'bg-brand-50 border border-brand-100' : 'bg-white border border-slate-100'}`}>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-xs font-semibold text-slate-700">{cAuthor?.name}</span>
                      <span className="text-[10px] text-slate-400">
                        {formatDistanceToNow(new Date(c.createdAt), { addSuffix: true })}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{c.content}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Reply box */}
          <ReplyBox postId={post.id} currentUser={getUserById(currentUserId)} />
        </div>
      )}
    </div>
  );
}

function ReplyBox({ postId: _postId, currentUser }: { postId: string; currentUser: ReturnType<typeof getUserById> }) {
  const [text, setText] = useState('');

  const handleReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    toast.success('Reply posted!');
    setText('');
  };

  return (
    <form onSubmit={handleReply} className="flex items-center gap-2 mt-3">
      <img src={currentUser?.avatar} alt={currentUser?.name} className="w-7 h-7 rounded-full flex-shrink-0" />
      <div className="flex-1 flex items-center bg-white border border-slate-200 rounded-full px-3 py-1.5 gap-2 focus-within:ring-2 focus-within:ring-brand-300 transition">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Write a reply..."
          className="flex-1 bg-transparent text-xs outline-none text-slate-700 placeholder-slate-400"
        />
        {text.trim() && (
          <button type="submit" className="text-brand-600 hover:text-brand-700 flex-shrink-0 text-xs font-medium">
            Post
          </button>
        )}
      </div>
    </form>
  );
}
