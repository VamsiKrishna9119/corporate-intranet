import { useState } from 'react';
import { BookOpen, Download, Search, FileText, FileSpreadsheet, File, ThumbsUp, ThumbsDown, MessageSquare, Pin, CheckCircle2 } from 'lucide-react';
import { DOCUMENTS, FORUM_POSTS } from '../data';
import { getUserById } from '../data';
import { formatDistanceToNow } from 'date-fns';
import toast from 'react-hot-toast';

const DOC_CATEGORIES = ['all', 'handbook', 'policy', 'guide', 'template', 'compliance', 'benefits'] as const;
const FORUM_CATEGORIES = ['all', 'general', 'technical', 'culture', 'ideas', 'announcements', 'help'] as const;

const FILE_ICONS: Record<string, any> = {
  pdf: { icon: FileText, color: 'text-rose-500 bg-rose-50' },
  doc: { icon: File, color: 'text-blue-500 bg-blue-50' },
  xlsx: { icon: FileSpreadsheet, color: 'text-emerald-500 bg-emerald-50' },
  ppt: { icon: File, color: 'text-orange-500 bg-orange-50' },
};

const FORUM_CAT_COLORS: Record<string, string> = {
  general: 'bg-slate-100 text-slate-700',
  technical: 'bg-blue-100 text-blue-700',
  culture: 'bg-pink-100 text-pink-700',
  ideas: 'bg-amber-100 text-amber-700',
  announcements: 'bg-brand-100 text-brand-700',
  help: 'bg-emerald-100 text-emerald-700',
};

export default function KnowledgeHubPage() {
  const [tab, setTab] = useState<'docs' | 'forum'>('docs');
  const [docCat, setDocCat] = useState<string>('all');
  const [forumCat, setForumCat] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [expandedPost, setExpandedPost] = useState<string | null>(null);

  const filteredDocs = DOCUMENTS.filter(d => {
    const matchCat = docCat === 'all' || d.category === docCat;
    const matchSearch = !search || d.title.toLowerCase().includes(search.toLowerCase()) || d.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  const filteredPosts = FORUM_POSTS.filter(p => {
    const matchCat = forumCat === 'all' || p.category === forumCat;
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.content.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-teal-100 rounded-xl flex items-center justify-center">
          <BookOpen size={18} className="text-teal-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900">Knowledge Hub</h1>
          <p className="text-slate-500 text-sm">Policies, handbooks, guides, and team discussions</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit">
        {(['docs', 'forum'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${tab === t ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            {t === 'docs' ? '📄 Documents & Policies' : '💬 Forum & Discussions'}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder={tab === 'docs' ? 'Search documents...' : 'Search discussions...'}
          className="input pl-8 text-sm"
        />
      </div>

      {tab === 'docs' && (
        <div className="space-y-4">
          {/* Category filter */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {DOC_CATEGORIES.map(c => (
              <button
                key={c}
                onClick={() => setDocCat(c)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap flex-shrink-0 transition-colors ${docCat === c ? 'bg-brand-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
              >
                {c === 'all' ? 'All' : c.charAt(0).toUpperCase() + c.slice(1)}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDocs.map(doc => {
              const { icon: FIcon, color: fColor } = FILE_ICONS[doc.fileType] || FILE_ICONS.pdf;
              return (
                <div key={doc.id} className="card card-hover p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${fColor}`}>
                      <FIcon size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-slate-800 text-sm line-clamp-2 leading-snug">{doc.title}</h3>
                      <span className={`badge mt-1 ${
                        doc.category === 'compliance' ? 'bg-rose-100 text-rose-700' :
                        doc.category === 'handbook' ? 'bg-purple-100 text-purple-700' :
                        doc.category === 'policy' ? 'bg-brand-100 text-brand-700' :
                        'bg-slate-100 text-slate-600'
                      }`}>{doc.category}</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-2 mb-3">{doc.description}</p>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{doc.fileSize} · {doc.fileType.toUpperCase()}</span>
                    <span className="flex items-center gap-1">
                      <Download size={11} />
                      {doc.downloads}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {doc.tags.slice(0, 3).map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                  <button
                    onClick={() => toast.success(`Downloading: ${doc.title}`)}
                    className="btn-primary w-full mt-3 text-xs flex items-center justify-center gap-1.5"
                  >
                    <Download size={12} />
                    Download
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'forum' && (
        <div className="space-y-4 max-w-3xl">
          {/* Category filter */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {FORUM_CATEGORIES.map(c => (
              <button
                key={c}
                onClick={() => setForumCat(c)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap flex-shrink-0 transition-colors ${forumCat === c ? 'bg-brand-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
              >
                {c === 'all' ? 'All Topics' : c.charAt(0).toUpperCase() + c.slice(1)}
              </button>
            ))}
          </div>

          {filteredPosts.map(post => {
            const author = getUserById(post.authorId);
            const isExpanded = expandedPost === post.id;
            const totalVotes = post.votes.up.length;

            return (
              <div key={post.id} className={`card overflow-hidden ${post.pinned ? 'border-brand-200' : ''}`}>
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    {/* Vote column */}
                    <div className="flex flex-col items-center gap-1 flex-shrink-0 pt-1">
                      <button onClick={() => toast.success('Voted up!')} className="text-slate-300 hover:text-emerald-500 transition-colors">
                        <ThumbsUp size={14} />
                      </button>
                      <span className="text-xs font-semibold text-slate-600">{totalVotes}</span>
                      <button onClick={() => toast('Vote removed')} className="text-slate-300 hover:text-rose-500 transition-colors">
                        <ThumbsDown size={14} />
                      </button>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          {post.pinned && <Pin size={12} className="text-brand-500" />}
                          {post.solved && <CheckCircle2 size={14} className="text-emerald-500" />}
                          <span className={`badge ${FORUM_CAT_COLORS[post.category]}`}>{post.category}</span>
                        </div>
                      </div>

                      <h3
                        className="font-semibold text-slate-800 text-sm mb-1 cursor-pointer hover:text-brand-600"
                        onClick={() => setExpandedPost(isExpanded ? null : post.id)}
                      >
                        {post.solved && '✅ '}{post.title}
                      </h3>

                      <p className={`text-xs text-slate-600 leading-relaxed ${isExpanded ? '' : 'line-clamp-2'}`}>
                        {post.content}
                      </p>

                      {!isExpanded && (
                        <button onClick={() => setExpandedPost(post.id)} className="text-xs text-brand-600 hover:underline mt-0.5">
                          Read more
                        </button>
                      )}

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 mt-2">
                        {post.tags.map(t => <span key={t} className="tag">#{t}</span>)}
                      </div>

                      {/* Meta */}
                      <div className="flex items-center gap-3 mt-2 text-xs text-slate-400 flex-wrap">
                        <div className="flex items-center gap-1.5">
                          <img src={author?.avatar} alt={author?.name} className="w-4 h-4 rounded-full" />
                          <span>{author?.name}</span>
                        </div>
                        <span>{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</span>
                        <span className="flex items-center gap-1">
                          <MessageSquare size={11} />
                          {post.comments.length} replies
                        </span>
                        <span>{post.views} views</span>
                      </div>
                    </div>
                  </div>

                  {/* Comments */}
                  {isExpanded && post.comments.length > 0 && (
                    <div className="mt-3 border-t border-slate-100 pt-3 ml-8">
                      <div className="space-y-2.5">
                        {post.comments.map(c => {
                          const cAuthor = getUserById(c.authorId);
                          return (
                            <div key={c.id} className="flex items-start gap-2">
                              <img src={cAuthor?.avatar} alt={cAuthor?.name} className="w-6 h-6 rounded-full flex-shrink-0" />
                              <div className="flex-1 bg-slate-50 rounded-lg px-3 py-1.5">
                                <p className="text-xs font-semibold text-slate-700">{cAuthor?.name}</p>
                                <p className="text-xs text-slate-600 mt-0.5">{c.content}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
