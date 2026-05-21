import { useNavigate } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { useAuth } from '../contexts/AuthContext';
import { ANNOUNCEMENTS, RECOGNITIONS, EVENTS, LEADERBOARD, USERS, PROJECTS } from '../data';
import { getUserById } from '../data';
import { formatDistanceToNow, format, isAfter, parseISO } from 'date-fns';
import { Megaphone, Trophy, CalendarDays, TrendingUp, Users, Star, ArrowRight, Pin, Zap } from 'lucide-react';

const ENGAGEMENT_DATA = [
  { month: 'Jan', posts: 42, reactions: 128, comments: 64 },
  { month: 'Feb', posts: 58, reactions: 176, comments: 89 },
  { month: 'Mar', posts: 71, reactions: 214, comments: 108 },
  { month: 'Apr', posts: 63, reactions: 195, comments: 97 },
  { month: 'May', posts: 88, reactions: 267, comments: 134 },
];

const DEPT_ACTIVITY = [
  { dept: 'Eng', score: 87 },
  { dept: 'Sales', score: 74 },
  { dept: 'HR', score: 92 },
  { dept: 'Design', score: 81 },
  { dept: 'Product', score: 79 },
  { dept: 'Finance', score: 65 },
  { dept: 'Ops', score: 70 },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const pinned = ANNOUNCEMENTS.filter(a => a.pinned).slice(0, 2);
  const latest = ANNOUNCEMENTS.filter(a => !a.pinned).slice(0, 3);
  const upcomingEvents = EVENTS
    .filter(e => isAfter(parseISO(e.date), new Date()))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 4);
  const recentRecognitions = RECOGNITIONS.filter(r => r.approved).slice(0, 3);
  const topPeople = LEADERBOARD.slice(0, 5);
  const newJoinees = USERS.filter(u => u.isNewJoinee);
  const ongoingProjects = PROJECTS.filter(p => p.status === 'ongoing').slice(0, 3);

  const STATS = [
    { label: 'Total Employees', value: USERS.length, icon: Users, color: 'text-brand-600', bg: 'bg-brand-50' },
    { label: 'Announcements This Month', value: ANNOUNCEMENTS.length, icon: Megaphone, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Recognitions Given', value: RECOGNITIONS.length, icon: Trophy, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Upcoming Events', value: upcomingEvents.length, icon: CalendarDays, color: 'text-rose-600', bg: 'bg-rose-50' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="card p-5 bg-gradient-to-r from-brand-600 to-brand-700 text-white border-0">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
            <p className="text-brand-200 text-sm mt-1">Here's what's happening across ConnectHQ today</p>
          </div>
          <div className="text-right text-xs text-brand-200 hidden sm:block">
            <p className="font-semibold text-white">{format(new Date(), 'EEEE')}</p>
            <p>{format(new Date(), 'dd MMM yyyy')}</p>
          </div>
        </div>

        {/* Quick stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
          {STATS.map(s => (
            <div key={s.label} className="bg-white/15 rounded-xl px-3 py-2.5">
              <p className="text-2xl font-bold text-white">{s.value}</p>
              <p className="text-xs text-brand-200 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pinned announcements */}
      {pinned.length > 0 && (
        <div className="space-y-2.5">
          {pinned.map(a => {
            const author = getUserById(a.authorId);
            return (
              <div
                key={a.id}
                onClick={() => navigate('/announcements')}
                className="card p-4 border-l-4 border-brand-500 cursor-pointer hover:shadow-card-hover transition-shadow"
              >
                <div className="flex items-start gap-3">
                  <Pin size={14} className="text-brand-500 mt-1 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-800 leading-snug">{a.title}</h3>
                      <span className={`badge flex-shrink-0 ${
                        a.category === 'urgent' ? 'bg-rose-100 text-rose-700' :
                        a.category === 'achievement' ? 'bg-amber-100 text-amber-700' :
                        'bg-brand-100 text-brand-700'
                      }`}>
                        {a.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{a.content}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <img src={author?.avatar} alt={author?.name} className="w-4 h-4 rounded-full" />
                        {author?.name}
                      </span>
                      <span>{formatDistanceToNow(new Date(a.publishedAt), { addSuffix: true })}</span>
                      <span>{a.reactions.reduce((s, r) => s + r.userIds.length, 0)} reactions</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Main 2-col grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left — feed 2 cols */}
        <div className="lg:col-span-2 space-y-5">
          {/* Latest announcements */}
          <div className="card">
            <div className="flex items-center justify-between p-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Megaphone size={16} className="text-brand-600" />
                <h2 className="section-title text-base">Latest Updates</h2>
              </div>
              <button onClick={() => navigate('/announcements')} className="text-xs text-brand-600 hover:underline flex items-center gap-1">
                View all <ArrowRight size={12} />
              </button>
            </div>
            <div className="divide-y divide-slate-50">
              {latest.map(a => {
                const author = getUserById(a.authorId);
                const totalReactions = a.reactions.reduce((s, r) => s + r.userIds.length, 0);
                return (
                  <div key={a.id} className="p-4 hover:bg-slate-50/50 cursor-pointer" onClick={() => navigate('/announcements')}>
                    <div className="flex items-start gap-2.5">
                      <img src={author?.avatar} alt={author?.name} className="w-7 h-7 rounded-full flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-slate-800 leading-snug">{a.title}</h4>
                        <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{a.content}</p>
                        <div className="flex items-center gap-3 mt-1.5 text-[11px] text-slate-400">
                          <span>{author?.name}</span>
                          <span>{formatDistanceToNow(new Date(a.publishedAt), { addSuffix: true })}</span>
                          {totalReactions > 0 && <span>{totalReactions} reactions</span>}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recognition feed */}
          <div className="card">
            <div className="flex items-center justify-between p-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Trophy size={16} className="text-amber-500" />
                <h2 className="section-title text-base">Recognition Wall</h2>
              </div>
              <button onClick={() => navigate('/recognition')} className="text-xs text-brand-600 hover:underline flex items-center gap-1">
                View all <ArrowRight size={12} />
              </button>
            </div>
            <div className="p-4 space-y-3">
              {recentRecognitions.map(r => {
                const to = getUserById(r.toId);
                const from = r.fromId ? getUserById(r.fromId) : null;
                return (
                  <div key={r.id} className="flex items-start gap-3 p-3 bg-gradient-to-r from-amber-50/50 to-orange-50/30 rounded-xl border border-amber-100/50">
                    <div className="relative flex-shrink-0">
                      <img src={to?.avatar} alt={to?.name} className="w-10 h-10 rounded-full" />
                      {r.badge && <span className="absolute -bottom-1 -right-1 text-base">{r.badge}</span>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-800">{r.title}</p>
                      <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">{r.message}</p>
                      {from && (
                        <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                          <img src={from.avatar} alt={from.name} className="w-3.5 h-3.5 rounded-full" />
                          from {from.name}
                        </p>
                      )}
                    </div>
                    <span className="text-lg flex-shrink-0">
                      {r.type === 'new-joinee' ? '🎊' : r.type === 'achievement' ? '🏆' : r.type === 'work-anniversary' ? '🎂' : r.type === 'spotlight' ? '💡' : '👏'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Engagement chart */}
          <div className="card p-4">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={16} className="text-emerald-600" />
              <h2 className="section-title text-base">Platform Engagement</h2>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={ENGAGEMENT_DATA}>
                <defs>
                  <linearGradient id="postGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="reactGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0/0.1)', fontSize: 11 }} />
                <Area type="monotone" dataKey="reactions" name="Reactions" stroke="#4f46e5" strokeWidth={2} fill="url(#postGrad)" />
                <Area type="monotone" dataKey="comments" name="Comments" stroke="#06b6d4" strokeWidth={2} fill="url(#reactGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-5">
          {/* Upcoming events */}
          <div className="card">
            <div className="flex items-center justify-between p-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <CalendarDays size={16} className="text-rose-500" />
                <h2 className="section-title text-base">Upcoming</h2>
              </div>
              <button onClick={() => navigate('/calendar')} className="text-xs text-brand-600 hover:underline flex items-center gap-1">
                Full calendar <ArrowRight size={12} />
              </button>
            </div>
            <div className="p-3 space-y-2">
              {upcomingEvents.map(e => (
                <div key={e.id} className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-50 cursor-pointer" onClick={() => navigate('/calendar')}>
                  <div
                    className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                    style={{ backgroundColor: e.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-700 line-clamp-1">{e.title}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{format(parseISO(e.date), 'MMM d')} {e.time ? `· ${e.time.split('–')[0]}` : ''}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* New joinees */}
          {newJoinees.length > 0 && (
            <div className="card p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">🎊</span>
                <h2 className="section-title text-base">New Joinees</h2>
              </div>
              <div className="space-y-2.5">
                {newJoinees.map(u => (
                  <div key={u.id} className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigate(`/people/${u.id}`)}>
                    <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full border-2 border-emerald-100" />
                    <div>
                      <p className="text-sm font-medium text-slate-700">{u.name}</p>
                      <p className="text-xs text-slate-400">{u.designation} · {u.department}</p>
                    </div>
                    <span className="ml-auto badge bg-emerald-100 text-emerald-700 text-[10px]">NEW</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Top performers */}
          <div className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Star size={16} className="text-amber-500" />
                <h2 className="section-title text-base">Top Contributors</h2>
              </div>
              <button onClick={() => navigate('/leaderboard')} className="text-xs text-brand-600 hover:underline flex items-center gap-1">
                Full board <ArrowRight size={12} />
              </button>
            </div>
            <div className="space-y-2">
              {topPeople.map((entry, i) => {
                const u = getUserById(entry.userId);
                return (
                  <div key={entry.userId} className="flex items-center gap-2.5 cursor-pointer hover:bg-slate-50 rounded-lg p-1" onClick={() => navigate(`/people/${u?.id}`)}>
                    <span className={`text-xs font-bold w-5 text-center ${i === 0 ? 'text-amber-500' : i === 1 ? 'text-slate-400' : i === 2 ? 'text-orange-500' : 'text-slate-300'}`}>
                      {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
                    </span>
                    <img src={u?.avatar} alt={u?.name} className="w-7 h-7 rounded-full" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-slate-700 truncate">{u?.name}</p>
                      <p className="text-[10px] text-slate-400">{u?.department}</p>
                    </div>
                    <span className="text-xs font-semibold text-brand-600">{entry.points}p</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active projects */}
          <div className="card p-4">
            <div className="flex items-center gap-2 mb-3">
              <Zap size={16} className="text-brand-600" />
              <h2 className="section-title text-base">Active Projects</h2>
            </div>
            <div className="space-y-2.5">
              {ongoingProjects.map(p => (
                <div key={p.id} onClick={() => navigate('/business')} className="cursor-pointer hover:bg-slate-50 rounded-lg p-2 -mx-2">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-medium text-slate-700 line-clamp-1">{p.name}</p>
                    <span className={`badge flex-shrink-0 ${
                      p.status === 'ongoing' ? 'bg-blue-100 text-blue-700' :
                      p.status === 'milestone' ? 'bg-emerald-100 text-emerald-700' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {p.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">{p.department}</p>
                  {p.metrics?.[0] && (
                    <div className="mt-1.5 flex items-center gap-1.5">
                      <div className="flex-1 bg-slate-100 rounded-full h-1.5">
                        <div
                          className="bg-brand-500 rounded-full h-1.5"
                          style={{ width: p.metrics[0].value.includes('%') ? p.metrics[0].value : '40%' }}
                        />
                      </div>
                      <span className="text-[10px] text-slate-400">{p.metrics[0].value}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Department activity */}
      <div className="card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Users size={16} className="text-brand-600" />
          <h2 className="section-title text-base">Department Engagement Score</h2>
        </div>
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={DEPT_ACTIVITY} barSize={28}>
            <XAxis dataKey="dept" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} hide />
            <Tooltip formatter={(v) => [`${v}%`, 'Engagement']} contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0/0.1)', fontSize: 11 }} />
            <Bar dataKey="score" fill="#4f46e5" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
