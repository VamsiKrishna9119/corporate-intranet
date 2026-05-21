import { useState } from 'react';
import { Crown, ChevronDown, ChevronUp, Calendar, Heart, Bookmark } from 'lucide-react';
import { LEADERSHIP_MESSAGES, MEETING_OUTCOMES } from '../data';
import { getUserById } from '../data';
import { formatDistanceToNow, format } from 'date-fns';
import ReactionBar from '../components/common/ReactionBar';

export default function LeadershipPage() {
  const [tab, setTab] = useState<'messages' | 'outcomes'>('messages');
  const [expandedOutcome, setExpandedOutcome] = useState<string | null>('mo1');

  const featured = LEADERSHIP_MESSAGES.find(m => m.featured);
  const others = LEADERSHIP_MESSAGES.filter(m => !m.featured);

  const typeColors: Record<string, string> = {
    vision: 'bg-brand-100 text-brand-700',
    'monthly-update': 'bg-emerald-100 text-emerald-700',
    message: 'bg-amber-100 text-amber-700',
    milestone: 'bg-rose-100 text-rose-700',
  };
  const typeLabels: Record<string, string> = {
    vision: 'Vision',
    'monthly-update': 'Monthly Update',
    message: 'Leadership Message',
    milestone: 'Milestone',
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-brand-100 rounded-xl flex items-center justify-center">
          <Crown size={18} className="text-brand-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900">Leadership Corner</h1>
          <p className="text-slate-500 text-sm">Vision, messages and strategic updates from leadership</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit">
        {(['messages', 'outcomes'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${tab === t ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            {t === 'messages' ? '💬 Messages & Vision' : '📋 Meeting Outcomes'}
          </button>
        ))}
      </div>

      {tab === 'messages' && (
        <div className="space-y-5">
          {/* Featured message */}
          {featured && (() => {
            const author = getUserById(featured.authorId);
            return (
              <div className="card overflow-hidden border-brand-100">
                <div className="bg-gradient-to-r from-brand-600 to-brand-700 px-5 py-3 flex items-center justify-between">
                  <span className="text-brand-100 text-xs font-semibold uppercase tracking-wide">📌 Featured Vision</span>
                  <span className={`badge ${typeColors[featured.type]} text-xs`}>{typeLabels[featured.type]}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-start gap-3 mb-4">
                    <img src={author?.avatar} alt={author?.name} className="w-11 h-11 rounded-full border-2 border-brand-100" />
                    <div>
                      <h3 className="font-semibold text-slate-800">{author?.name}</h3>
                      <p className="text-xs text-slate-500">{author?.designation}</p>
                      <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                        <Calendar size={11} />
                        {format(new Date(featured.publishedAt), 'MMMM d, yyyy')}
                      </p>
                    </div>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 mb-3">{featured.title}</h2>
                  <div className="prose prose-sm max-w-none">
                    {featured.content.split('\n').map((para, i) => {
                      if (para.startsWith('**') && para.endsWith('**')) {
                        return <p key={i} className="font-semibold text-slate-800 mt-3 mb-1">{para.replace(/\*\*/g, '')}</p>;
                      }
                      if (!para.trim()) return <div key={i} className="h-2" />;
                      return <p key={i} className="text-sm text-slate-600 leading-relaxed">{para}</p>;
                    })}
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <ReactionBar reactions={featured.reactions} />
                    <button className="btn-ghost flex items-center gap-1.5 text-xs">
                      <Bookmark size={13} /> Save
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Other messages */}
          <div className="grid gap-4">
            {others.map(msg => {
              const author = getUserById(msg.authorId);
              return (
                <div key={msg.id} className="card p-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-start gap-3">
                      <img src={author?.avatar} alt={author?.name} className="w-9 h-9 rounded-full" />
                      <div>
                        <h3 className="text-sm font-semibold text-slate-800">{author?.name}</h3>
                        <p className="text-xs text-slate-500">{author?.designation}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{formatDistanceToNow(new Date(msg.publishedAt), { addSuffix: true })}</p>
                      </div>
                    </div>
                    <span className={`badge ${typeColors[msg.type]} text-xs flex-shrink-0`}>{typeLabels[msg.type]}</span>
                  </div>
                  <h2 className="text-base font-semibold text-slate-900 mb-2">{msg.title}</h2>
                  <div>
                    {msg.content.split('\n').slice(0, 6).map((para, i) => {
                      if (para.startsWith('**') && para.endsWith('**')) {
                        return <p key={i} className="font-semibold text-slate-700 mt-2 mb-0.5 text-sm">{para.replace(/\*\*/g, '')}</p>;
                      }
                      if (!para.trim()) return null;
                      return <p key={i} className="text-sm text-slate-600 leading-relaxed">{para}</p>;
                    })}
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <ReactionBar reactions={msg.reactions} />
                    <div className="flex items-center gap-1 text-xs text-slate-400">
                      <Heart size={12} />
                      {msg.reactions.reduce((s, r) => s + r.userIds.length, 0)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'outcomes' && (
        <div className="space-y-4">
          <p className="text-sm text-slate-500">Official outcomes from monthly leadership connect meetings — decisions, highlights and next steps.</p>
          {MEETING_OUTCOMES.map(outcome => {
            const isExpanded = expandedOutcome === outcome.id;
            return (
              <div key={outcome.id} className="card overflow-hidden">
                <button
                  onClick={() => setExpandedOutcome(isExpanded ? null : outcome.id)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50/50"
                >
                  <div>
                    <h3 className="font-semibold text-slate-800">{outcome.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                      <Calendar size={11} />
                      {outcome.month} {outcome.year}
                    </p>
                  </div>
                  {isExpanded ? <ChevronUp size={16} className="text-slate-400 flex-shrink-0" /> : <ChevronDown size={16} className="text-slate-400 flex-shrink-0" />}
                </button>

                {isExpanded && (
                  <div className="px-5 pb-5 border-t border-slate-100">
                    <div className="grid sm:grid-cols-3 gap-4 mt-4">
                      <div>
                        <h4 className="text-xs font-semibold text-emerald-700 uppercase tracking-wide mb-2">✅ Key Highlights</h4>
                        <ul className="space-y-1.5">
                          {outcome.highlights.map((h, i) => (
                            <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                              <span className="text-emerald-500 mt-0.5 flex-shrink-0">•</span>
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-brand-700 uppercase tracking-wide mb-2">📌 Decisions Made</h4>
                        <ul className="space-y-1.5">
                          {outcome.decisions.map((d, i) => (
                            <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                              <span className="text-brand-500 mt-0.5 flex-shrink-0">•</span>
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-amber-700 uppercase tracking-wide mb-2">⏭️ Next Steps</h4>
                        <ul className="space-y-1.5">
                          {outcome.nextSteps.map((n, i) => (
                            <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                              <span className="text-amber-500 mt-0.5 flex-shrink-0">•</span>
                              {n}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
