import { useState } from 'react';
import { BarChart2, Zap, ThumbsUp, MessageSquare, CalendarDays, Award } from 'lucide-react';
import { LEADERBOARD, MONTHLY_LEADERBOARD, BADGES_CATALOG } from '../data';
import { getUserById } from '../data';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts';

export default function LeaderboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [period, setPeriod] = useState<'monthly' | 'all-time'>('all-time');
  const [tab, setTab] = useState<'board' | 'badges'>('board');

  const board = period === 'monthly' ? MONTHLY_LEADERBOARD : LEADERBOARD;
  const myRank = LEADERBOARD.find(e => e.userId === user?.id);

  const top3 = board.slice(0, 3);
  const rest = board.slice(3);

  const myEntry = board.find(e => e.userId === user?.id);
  const radarData = myEntry ? [
    { subject: 'Appreciations', A: myEntry.appreciationsGiven },
    { subject: 'Posts', A: myEntry.postsCreated * 10 },
    { subject: 'Events', A: myEntry.eventsAttended * 10 },
    { subject: 'Received', A: myEntry.appreciationsReceived },
    { subject: 'Badges', A: myEntry.badges * 100 },
  ] : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-amber-100 rounded-xl flex items-center justify-center">
          <BarChart2 size={18} className="text-amber-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900">Leaderboard</h1>
          <p className="text-slate-500 text-sm">Celebrate top contributors and build a culture of recognition</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit">
        {(['board', 'badges'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${tab === t ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            {t === 'board' ? '🏆 Rankings' : '🎖️ Badges Catalog'}
          </button>
        ))}
      </div>

      {tab === 'board' && (
        <div className="space-y-5">
          {/* Period toggle */}
          <div className="flex gap-1 w-fit bg-slate-100 p-1 rounded-lg">
            {(['monthly', 'all-time'] as const).map(p => (
              <button key={p} onClick={() => setPeriod(p)} className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${period === p ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500'}`}>
                {p === 'monthly' ? '📅 This Month' : '🌟 All Time'}
              </button>
            ))}
          </div>

          {/* My stats card */}
          {myEntry && (
            <div className="card p-4 bg-gradient-to-r from-brand-50 to-accent-50 border-brand-200">
              <p className="text-xs font-semibold text-brand-700 mb-2">Your Standing</p>
              <div className="flex items-center gap-4 flex-wrap">
                <div className="text-center">
                  <p className="text-2xl font-bold text-brand-600">#{myEntry.rank}</p>
                  <p className="text-xs text-slate-500">Rank</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-slate-800">{myEntry.points}</p>
                  <p className="text-xs text-slate-500">Points</p>
                </div>
                <div className="flex gap-3 flex-wrap text-xs text-slate-600">
                  <div className="flex items-center gap-1"><ThumbsUp size={12} className="text-brand-500" />{myEntry.appreciationsGiven} given</div>
                  <div className="flex items-center gap-1"><Award size={12} className="text-amber-500" />{myEntry.appreciationsReceived} received</div>
                  <div className="flex items-center gap-1"><MessageSquare size={12} className="text-teal-500" />{myEntry.postsCreated} posts</div>
                  <div className="flex items-center gap-1"><CalendarDays size={12} className="text-rose-500" />{myEntry.eventsAttended} events</div>
                </div>
                {radarData.length > 0 && (
                  <div className="ml-auto hidden sm:block">
                    <ResponsiveContainer width={120} height={80}>
                      <RadarChart data={radarData}>
                        <PolarGrid stroke="#e2e8f0" />
                        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 7 }} />
                        <Radar dataKey="A" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.2} />
                        <Tooltip contentStyle={{ fontSize: 10 }} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Podium top 3 */}
          <div className="flex items-end justify-center gap-3">
            {/* 2nd place */}
            {top3[1] && (() => {
              const u = getUserById(top3[1].userId);
              return (
                <div className="flex flex-col items-center cursor-pointer" onClick={() => navigate(`/people/${u?.id}`)}>
                  <img src={u?.avatar} alt={u?.name} className="w-14 h-14 rounded-full border-4 border-slate-300 mb-2" />
                  <p className="text-xs font-semibold text-slate-700 text-center line-clamp-1 max-w-[80px]">{u?.name?.split(' ')[0]}</p>
                  <p className="text-xs text-slate-400">{top3[1].points}p</p>
                  <div className="bg-slate-200 rounded-t-xl w-20 h-16 flex items-center justify-center mt-2">
                    <span className="text-2xl">🥈</span>
                  </div>
                </div>
              );
            })()}

            {/* 1st place */}
            {top3[0] && (() => {
              const u = getUserById(top3[0].userId);
              return (
                <div className="flex flex-col items-center cursor-pointer" onClick={() => navigate(`/people/${u?.id}`)}>
                  <div className="text-2xl mb-1">👑</div>
                  <img src={u?.avatar} alt={u?.name} className="w-16 h-16 rounded-full border-4 border-amber-400 mb-2" />
                  <p className="text-xs font-bold text-slate-800 text-center line-clamp-1 max-w-[90px]">{u?.name?.split(' ')[0]}</p>
                  <p className="text-xs font-semibold text-amber-600">{top3[0].points}p</p>
                  <div className="bg-amber-200 rounded-t-xl w-20 h-24 flex items-center justify-center mt-2">
                    <span className="text-3xl">🥇</span>
                  </div>
                </div>
              );
            })()}

            {/* 3rd place */}
            {top3[2] && (() => {
              const u = getUserById(top3[2].userId);
              return (
                <div className="flex flex-col items-center cursor-pointer" onClick={() => navigate(`/people/${u?.id}`)}>
                  <img src={u?.avatar} alt={u?.name} className="w-14 h-14 rounded-full border-4 border-orange-300 mb-2" />
                  <p className="text-xs font-semibold text-slate-700 text-center line-clamp-1 max-w-[80px]">{u?.name?.split(' ')[0]}</p>
                  <p className="text-xs text-slate-400">{top3[2].points}p</p>
                  <div className="bg-orange-100 rounded-t-xl w-20 h-12 flex items-center justify-center mt-2">
                    <span className="text-2xl">🥉</span>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Rest of leaderboard */}
          <div className="card divide-y divide-slate-50">
            {rest.map((entry) => {
              const u = getUserById(entry.userId);
              const isMe = entry.userId === user?.id;
              return (
                <div
                  key={entry.userId}
                  className={`flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-slate-50 transition-colors ${isMe ? 'bg-brand-50' : ''}`}
                  onClick={() => navigate(`/people/${u?.id}`)}
                >
                  <span className="w-6 text-xs font-bold text-slate-400 text-center">#{entry.rank}</span>
                  <img src={u?.avatar} alt={u?.name} className="w-8 h-8 rounded-full" />
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${isMe ? 'text-brand-700' : 'text-slate-700'}`}>
                      {u?.name} {isMe && '(You)'}
                    </p>
                    <p className="text-xs text-slate-400 truncate">{u?.department}</p>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-400 flex-shrink-0">
                    <span className="hidden sm:flex items-center gap-1"><Zap size={11} />{entry.points}p</span>
                    <span className="hidden md:flex items-center gap-1"><ThumbsUp size={11} />{entry.appreciationsGiven}</span>
                    {entry.badges > 0 && <span className="badge bg-amber-100 text-amber-700">{entry.badges} 🎖️</span>}
                  </div>
                  <span className="font-semibold text-brand-600 text-sm">{entry.points}p</span>
                </div>
              );
            })}
          </div>

          {/* How points work */}
          <div className="card p-4 bg-slate-50 border-slate-100">
            <h3 className="text-sm font-semibold text-slate-700 mb-3">How to Earn Points</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: '👏', action: 'Give appreciation', points: '+50 pts' },
                { icon: '📝', action: 'Create forum post', points: '+30 pts' },
                { icon: '📅', action: 'Attend event', points: '+40 pts' },
                { icon: '🎖️', action: 'Earn a badge', points: '+200 pts' },
              ].map(i => (
                <div key={i.action} className="text-center bg-white rounded-xl p-3 border border-slate-100">
                  <span className="text-2xl">{i.icon}</span>
                  <p className="text-xs text-slate-600 mt-1">{i.action}</p>
                  <p className="text-xs font-bold text-emerald-600">{i.points}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'badges' && (
        <div className="space-y-4">
          <p className="text-sm text-slate-500">Earn badges by contributing to the platform, appreciating teammates, and hitting milestones.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {BADGES_CATALOG.map(badge => (
              <div key={badge.id} className="card p-4 flex items-start gap-3">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl bg-slate-50 flex-shrink-0">
                  {badge.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-800 text-sm">{badge.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{badge.description}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex-1 bg-slate-100 rounded-full h-1.5">
                      <div
                        className="h-1.5 rounded-full"
                        style={{
                          backgroundColor: badge.color,
                          width: `${Math.min(100, ((myRank?.points || 0) / badge.pointsRequired) * 100)}%`,
                        }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-400 flex-shrink-0">{badge.pointsRequired} pts</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
