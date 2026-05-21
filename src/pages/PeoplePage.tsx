import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { USERS } from '../data';
import { getUserById } from '../data';
import { useAuth } from '../contexts/AuthContext';
import { Users, Search, MapPin, Mail, Phone, Award, Briefcase, ArrowLeft, MessageSquare } from 'lucide-react';
import { format } from 'date-fns';

const DEPT_COLORS: Record<string, string> = {
  Engineering: 'bg-blue-100 text-blue-700',
  Sales: 'bg-orange-100 text-orange-700',
  Marketing: 'bg-pink-100 text-pink-700',
  HR: 'bg-purple-100 text-purple-700',
  Product: 'bg-brand-100 text-brand-700',
  Design: 'bg-rose-100 text-rose-700',
  Finance: 'bg-emerald-100 text-emerald-700',
  Operations: 'bg-teal-100 text-teal-700',
  Leadership: 'bg-amber-100 text-amber-700',
  Legal: 'bg-slate-100 text-slate-700',
};

export function PeopleDirectoryPage() {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const navigate = useNavigate();

  const depts = ['all', ...Array.from(new Set(USERS.map(u => u.department)))];
  const filtered = USERS.filter(u => {
    const matchSearch = !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.designation.toLowerCase().includes(search.toLowerCase()) || u.skills.some(s => s.toLowerCase().includes(search.toLowerCase()));
    const matchDept = deptFilter === 'all' || u.department === deptFilter;
    return matchSearch && matchDept;
  });

  // Group by department
  const grouped = filtered.reduce((acc, u) => {
    if (!acc[u.department]) acc[u.department] = [];
    acc[u.department].push(u);
    return acc;
  }, {} as Record<string, typeof USERS>);

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-teal-100 rounded-xl flex items-center justify-center">
          <Users size={18} className="text-teal-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900">People Directory</h1>
          <p className="text-slate-500 text-sm">Discover colleagues, explore skills, and connect across teams</p>
        </div>
      </div>

      {/* Search & filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, role, or skill..." className="input pl-8" />
        </div>
        <div className="flex gap-1 overflow-x-auto">
          {depts.map(d => (
            <button
              key={d}
              onClick={() => setDeptFilter(d)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap flex-shrink-0 transition-colors ${deptFilter === d ? 'bg-brand-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            >
              {d === 'all' ? 'All Departments' : d}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-slate-400">{filtered.length} people</p>

      {/* Directory — by department */}
      {Object.entries(grouped).map(([dept, people]) => (
        <div key={dept}>
          <div className="flex items-center gap-2 mb-3">
            <span className={`badge ${DEPT_COLORS[dept] || 'bg-slate-100 text-slate-700'}`}>{dept}</span>
            <span className="text-xs text-slate-400">{people.length} members</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {people.map(person => (
              <div
                key={person.id}
                onClick={() => navigate(`/people/${person.id}`)}
                className="card card-hover p-4 cursor-pointer flex items-start gap-3"
              >
                <div className="relative flex-shrink-0">
                  <img src={person.avatar} alt={person.name} className="w-12 h-12 rounded-full" />
                  {person.isNewJoinee && (
                    <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-[9px] px-1 py-0.5 rounded-full font-bold">NEW</span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-slate-800 text-sm truncate">{person.name}</h3>
                  <p className="text-xs text-slate-500 truncate">{person.designation}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <MapPin size={10} className="text-slate-400" />
                    <span className="text-[11px] text-slate-400 truncate">{person.location}</span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {person.skills.slice(0, 2).map(s => <span key={s} className="tag">{s}</span>)}
                    {person.skills.length > 2 && <span className="tag">+{person.skills.length - 2}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function PersonProfilePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const person = getUserById(id || '');

  if (!person) return <div className="text-center py-12 text-slate-400">Person not found</div>;

  const manager = person.manager ? getUserById(person.manager) : null;
  const reports = USERS.filter(u => u.manager === person.id);
  const isMe = currentUser?.id === person.id;

  return (
    <div className="max-w-2xl space-y-5">
      <button onClick={() => navigate('/people')} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700">
        <ArrowLeft size={15} />
        Back to Directory
      </button>

      {/* Profile header */}
      <div className="card overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-brand-500 to-brand-700" />
        <div className="px-5 pb-5">
          <div className="flex items-end gap-4 -mt-10 mb-4">
            <img src={person.avatar} alt={person.name} className="w-20 h-20 rounded-2xl border-4 border-white shadow-md" />
            {isMe ? (
              <button className="ml-auto btn-secondary text-xs">Edit Profile</button>
            ) : (
              <button className="ml-auto btn-primary text-xs flex items-center gap-1.5">
                <MessageSquare size={13} />
                Appreciate
              </button>
            )}
          </div>

          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-xl font-bold text-slate-900">{person.name}</h1>
              <p className="text-slate-600 text-sm">{person.designation}</p>
              <div className="flex items-center gap-3 mt-1 flex-wrap">
                <span className={`badge ${DEPT_COLORS[person.department] || 'bg-slate-100 text-slate-600'}`}>{person.department}</span>
                <span className={`badge ${
                  person.role === 'admin' ? 'bg-rose-100 text-rose-700' :
                  person.role === 'hr' ? 'bg-purple-100 text-purple-700' :
                  person.role === 'manager' ? 'bg-amber-100 text-amber-700' :
                  'bg-brand-100 text-brand-700'
                }`}>{person.role}</span>
                {person.isNewJoinee && <span className="badge bg-emerald-100 text-emerald-700">🌱 New Joinee</span>}
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-brand-600">{person.points}</p>
              <p className="text-xs text-slate-400">Engagement Points</p>
            </div>
          </div>

          {person.bio && (
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">{person.bio}</p>
          )}

          {/* Contact */}
          <div className="grid grid-cols-2 gap-2 mt-4 text-xs text-slate-500">
            <div className="flex items-center gap-1.5">
              <Mail size={12} className="text-slate-400" />
              <a href={`mailto:${person.email}`} className="hover:text-brand-600 truncate">{person.email}</a>
            </div>
            <div className="flex items-center gap-1.5">
              <Phone size={12} className="text-slate-400" />
              <span>{person.phone}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin size={12} className="text-slate-400" />
              <span>{person.location}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Briefcase size={12} className="text-slate-400" />
              <span>Joined {format(new Date(person.joinDate), 'MMM yyyy')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="card p-4">
        <h2 className="section-title text-sm mb-3">Skills & Expertise</h2>
        <div className="flex flex-wrap gap-2">
          {person.skills.map(s => (
            <span key={s} className="px-3 py-1 bg-brand-50 text-brand-700 rounded-full text-xs font-medium border border-brand-100">
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Badges */}
      {person.badges.length > 0 && (
        <div className="card p-4">
          <h2 className="section-title text-sm mb-3 flex items-center gap-1.5">
            <Award size={15} className="text-amber-500" />
            Badges
          </h2>
          <div className="flex flex-wrap gap-3">
            {person.badges.map(b => (
              <div key={b.id} className="flex items-center gap-2 bg-slate-50 rounded-xl px-3 py-2 border border-slate-100">
                <span className="text-xl">{b.icon}</span>
                <div>
                  <p className="text-xs font-semibold text-slate-700">{b.name}</p>
                  <p className="text-[10px] text-slate-400">Earned {format(new Date(b.earnedDate), 'MMM yyyy')}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Org context */}
      {(manager || reports.length > 0) && (
        <div className="card p-4">
          <h2 className="section-title text-sm mb-3">Organization</h2>
          {manager && (
            <div className="mb-3">
              <p className="text-xs text-slate-400 mb-1.5">Reports to</p>
              <div
                className="flex items-center gap-2.5 cursor-pointer hover:bg-slate-50 rounded-lg p-1.5 -mx-1.5"
                onClick={() => navigate(`/people/${manager.id}`)}
              >
                <img src={manager.avatar} alt={manager.name} className="w-8 h-8 rounded-full" />
                <div>
                  <p className="text-sm font-medium text-slate-700">{manager.name}</p>
                  <p className="text-xs text-slate-400">{manager.designation}</p>
                </div>
              </div>
            </div>
          )}
          {reports.length > 0 && (
            <div>
              <p className="text-xs text-slate-400 mb-1.5">Direct Reports ({reports.length})</p>
              <div className="space-y-1.5">
                {reports.map(r => (
                  <div
                    key={r.id}
                    className="flex items-center gap-2.5 cursor-pointer hover:bg-slate-50 rounded-lg p-1.5 -mx-1.5"
                    onClick={() => navigate(`/people/${r.id}`)}
                  >
                    <img src={r.avatar} alt={r.name} className="w-7 h-7 rounded-full" />
                    <div>
                      <p className="text-xs font-medium text-slate-700">{r.name}</p>
                      <p className="text-[11px] text-slate-400">{r.designation}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
