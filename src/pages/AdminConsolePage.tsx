import { useState } from 'react';
import { Settings, CheckCircle2, AlertTriangle, Eye, Edit2, Trash2, UserPlus, Bell } from 'lucide-react';
import { USERS, RECOGNITIONS, ANNOUNCEMENTS } from '../data';
import { getUserById } from '../data';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const MONTHLY_GROWTH = [
  { month: 'Jan', headcount: 78, attrition: 1 },
  { month: 'Feb', headcount: 82, attrition: 2 },
  { month: 'Mar', headcount: 90, attrition: 1 },
  { month: 'Apr', headcount: 92, attrition: 0 },
  { month: 'May', headcount: 94, attrition: 1 },
];

const ENGAGEMENT_METRICS = [
  { metric: 'Platform DAU', value: '312', change: '+18%', color: 'text-emerald-600' },
  { metric: 'Posts This Month', value: '88', change: '+12%', color: 'text-emerald-600' },
  { metric: 'Avg Session', value: '7.2 min', change: '+2.1 min', color: 'text-emerald-600' },
  { metric: 'eNPS Score', value: '68', change: '+7', color: 'text-emerald-600' },
];

const DEPT_DIST = [
  { name: 'Engineering', value: 18, color: '#4f46e5' },
  { name: 'Sales', value: 12, color: '#f97316' },
  { name: 'HR', value: 5, color: '#8b5cf6' },
  { name: 'Design', value: 6, color: '#ec4899' },
  { name: 'Product', value: 8, color: '#06b6d4' },
  { name: 'Finance', value: 4, color: '#10b981' },
  { name: 'Operations', value: 9, color: '#14b8a6' },
  { name: 'Marketing', value: 8, color: '#f59e0b' },
  { name: 'Leadership', value: 5, color: '#6366f1' },
  { name: 'Legal', value: 3, color: '#64748b' },
];

const PENDING_RECOGNITIONS = RECOGNITIONS.filter(r => !r.approved);

export default function AdminConsolePage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<'analytics' | 'users' | 'moderation' | 'announcements'>('analytics');
  const [userSearch, setUserSearch] = useState('');

  if (user?.role !== 'hr' && user?.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  const filteredUsers = USERS.filter(u =>
    !userSearch || u.name.toLowerCase().includes(userSearch.toLowerCase()) || u.email.toLowerCase().includes(userSearch.toLowerCase())
  );

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="card p-4 bg-gradient-to-r from-slate-800 to-slate-900 text-white border-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center">
            <Settings size={18} />
          </div>
          <div>
            <h1 className="text-xl font-bold">Admin Console</h1>
            <p className="text-slate-400 text-sm">HR & Admin command center for ConnectHQ</p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
          {ENGAGEMENT_METRICS.map(m => (
            <div key={m.metric} className="bg-white/10 rounded-xl px-3 py-2">
              <p className="text-lg font-bold">{m.value}</p>
              <p className="text-xs text-slate-400">{m.metric}</p>
              <p className={`text-xs font-semibold mt-0.5 ${m.color}`}>{m.change}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl overflow-x-auto">
        {([
          { id: 'analytics', label: '📊 Analytics' },
          { id: 'users', label: '👥 User Management' },
          { id: 'moderation', label: '🛡️ Moderation' },
          { id: 'announcements', label: '📢 Publish' },
        ] as const).map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all flex-shrink-0 ${tab === t.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'analytics' && (
        <div className="space-y-5">
          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-5">
            {/* Headcount trend */}
            <div className="card p-4">
              <h3 className="section-title text-sm mb-4">Headcount Growth</h3>
              <ResponsiveContainer width="100%" height={160}>
                <LineChart data={MONTHLY_GROWTH}>
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[70, 100]} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: 8, border: 'none', fontSize: 11 }} />
                  <Line type="monotone" dataKey="headcount" stroke="#4f46e5" strokeWidth={2} dot={{ r: 3, fill: '#4f46e5' }} name="Headcount" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Dept distribution */}
            <div className="card p-4">
              <h3 className="section-title text-sm mb-4">Department Distribution</h3>
              <div className="flex items-center gap-4">
                <ResponsiveContainer width="50%" height={160}>
                  <PieChart>
                    <Pie data={DEPT_DIST} cx="50%" cy="50%" innerRadius={40} outerRadius={70} dataKey="value" paddingAngle={2}>
                      {DEPT_DIST.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v) => [`${v} people`, '']} contentStyle={{ borderRadius: 8, border: 'none', fontSize: 11 }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex-1 grid grid-cols-2 gap-1.5">
                  {DEPT_DIST.slice(0, 6).map(d => (
                    <div key={d.name} className="flex items-center gap-1.5 text-xs">
                      <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: d.color }} />
                      <span className="text-slate-600 truncate">{d.name}</span>
                      <span className="text-slate-400 ml-auto">{d.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Recognition stats */}
          <div className="card p-4">
            <h3 className="section-title text-sm mb-4">Engagement Activity — May 2026</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { label: 'Recognitions Published', value: RECOGNITIONS.filter(r => r.approved).length, sub: '+3 pending review', icon: '🏆' },
                { label: 'Forum Posts', value: 6, sub: '3 solved, 28 replies', icon: '💬' },
                { label: 'Event RSVPs', value: 156, sub: 'Across 5 events', icon: '📅' },
              ].map(s => (
                <div key={s.label} className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                  <span className="text-2xl">{s.icon}</span>
                  <p className="text-2xl font-bold text-slate-800 mt-1">{s.value}</p>
                  <p className="text-xs font-medium text-slate-600">{s.label}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{s.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'users' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <input
              value={userSearch}
              onChange={e => setUserSearch(e.target.value)}
              placeholder="Search employees..."
              className="input text-sm max-w-xs"
            />
            <button
              onClick={() => toast.success('Invite sent!')}
              className="btn-primary flex items-center gap-1.5 flex-shrink-0"
            >
              <UserPlus size={14} />
              Invite Employee
            </button>
          </div>

          <div className="card overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50 text-xs text-slate-500 uppercase tracking-wider">
                <tr>
                  <th className="text-left px-4 py-3 font-medium">Employee</th>
                  <th className="text-left px-4 py-3 font-medium hidden sm:table-cell">Department</th>
                  <th className="text-left px-4 py-3 font-medium hidden md:table-cell">Role</th>
                  <th className="text-left px-4 py-3 font-medium hidden lg:table-cell">Joined</th>
                  <th className="text-left px-4 py-3 font-medium">Points</th>
                  <th className="text-left px-4 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredUsers.map(u => (
                  <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <img src={u.avatar} alt={u.name} className="w-7 h-7 rounded-full flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-slate-800">{u.name}</p>
                          <p className="text-xs text-slate-400">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <span className="text-xs text-slate-600">{u.department}</span>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span className={`badge text-xs ${
                        u.role === 'admin' ? 'bg-rose-100 text-rose-700' :
                        u.role === 'hr' ? 'bg-purple-100 text-purple-700' :
                        u.role === 'manager' ? 'bg-amber-100 text-amber-700' :
                        'bg-slate-100 text-slate-600'
                      }`}>{u.role}</span>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <span className="text-xs text-slate-400">{format(new Date(u.joinDate), 'MMM yyyy')}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-semibold text-brand-600">{u.points}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button onClick={() => toast.success('Viewing profile')} className="p-1.5 hover:bg-slate-100 rounded text-slate-400 hover:text-brand-600">
                          <Eye size={13} />
                        </button>
                        <button onClick={() => toast.success('Editing user')} className="p-1.5 hover:bg-slate-100 rounded text-slate-400 hover:text-amber-600">
                          <Edit2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'moderation' && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 p-3 bg-amber-50 rounded-xl border border-amber-100 text-sm text-amber-700">
            <AlertTriangle size={16} />
            <span>{PENDING_RECOGNITIONS.length} recognitions pending review</span>
          </div>

          <h3 className="section-title text-base">Recognition Moderation Queue</h3>
          {RECOGNITIONS.filter(r => r.approved).slice(0, 5).map(r => {
            const to = getUserById(r.toId);
            const from = r.fromId ? getUserById(r.fromId) : null;
            return (
              <div key={r.id} className="card p-4 flex items-start gap-3">
                <img src={to?.avatar} alt={to?.name} className="w-9 h-9 rounded-full flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-slate-800">{r.title}</h4>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{r.message}</p>
                  <div className="flex items-center gap-2 mt-1.5 text-xs text-slate-400">
                    {from && <span>From {from.name}</span>}
                    <span>→ To {to?.name}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="badge bg-emerald-100 text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 size={10} /> Approved
                  </span>
                  <button onClick={() => toast.success('Post removed')} className="p-1.5 hover:bg-rose-50 rounded text-slate-300 hover:text-rose-500 transition-colors">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            );
          })}

          <h3 className="section-title text-base mt-4">Recent Announcements</h3>
          {ANNOUNCEMENTS.slice(0, 4).map(a => (
            <div key={a.id} className="card p-4 flex items-start gap-3">
              <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Bell size={14} className="text-slate-500" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-slate-800 line-clamp-1">{a.title}</h4>
                <p className="text-xs text-slate-400 mt-0.5">{a.category} · {a.reactions.reduce((s, r) => s + r.userIds.length, 0)} reactions · {a.comments.length} comments</p>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <button onClick={() => toast.success('Edited')} className="p-1.5 hover:bg-slate-100 rounded text-slate-400 hover:text-amber-600 transition-colors">
                  <Edit2 size={13} />
                </button>
                <button onClick={() => toast.success('Removed')} className="p-1.5 hover:bg-rose-50 rounded text-slate-400 hover:text-rose-500 transition-colors">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'announcements' && (
        <div className="max-w-2xl space-y-4">
          <h3 className="section-title text-base">Publish New Announcement</h3>
          <div className="card p-5 space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Title *</label>
              <input placeholder="Announcement title..." className="input text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Category *</label>
              <select className="input text-sm">
                <option value="company">Company</option>
                <option value="policy">Policy</option>
                <option value="event">Event</option>
                <option value="achievement">Achievement</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Content *</label>
              <textarea rows={6} placeholder="Write your announcement..." className="input text-sm resize-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Visible To</label>
                <select className="input text-sm">
                  <option value="all">All Employees</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Sales">Sales</option>
                  <option value="HR">HR</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Pin this post?</label>
                <select className="input text-sm">
                  <option value="false">No — Regular post</option>
                  <option value="true">Yes — Pin to top</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => toast.success('Draft saved!')} className="btn-secondary flex-1">Save Draft</button>
              <button onClick={() => toast.success('Announcement published! 🎉')} className="btn-primary flex-1">Publish Now</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
