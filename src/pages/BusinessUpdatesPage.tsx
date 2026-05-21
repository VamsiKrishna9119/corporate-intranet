import { useState } from 'react';
import { Rocket, TrendingUp, CheckCircle2, Clock, Zap, Users } from 'lucide-react';
import { PROJECTS } from '../data';
import { getUserById } from '../data';

const STATUS_CONFIG = {
  ongoing: { label: 'In Progress', color: 'bg-blue-100 text-blue-700', icon: Clock },
  milestone: { label: 'Milestone', color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle2 },
  completed: { label: 'Completed', color: 'bg-slate-100 text-slate-600', icon: CheckCircle2 },
};

const DEPT_COLORS: Record<string, string> = {
  Engineering: 'bg-blue-100 text-blue-700',
  Sales: 'bg-orange-100 text-orange-700',
  Marketing: 'bg-pink-100 text-pink-700',
  HR: 'bg-purple-100 text-purple-700',
  Product: 'bg-brand-100 text-brand-700',
  Design: 'bg-rose-100 text-rose-700',
  Finance: 'bg-emerald-100 text-emerald-700',
  Operations: 'bg-teal-100 text-teal-700',
};

const DEPT_STATS = [
  { dept: 'Engineering', projects: 3, wins: 12, impact: 'Platform 99.97% uptime · 3x perf gain' },
  { dept: 'Sales', projects: 2, wins: 14, impact: '₹48Cr ARR · 14 new logos' },
  { dept: 'Product', projects: 3, wins: 47, impact: '47 features shipped · NPS 72' },
  { dept: 'Design', projects: 1, wins: 3, impact: 'Brand refresh · Activation +25%' },
  { dept: 'HR', projects: 2, wins: 8, impact: 'eNPS 68 · Culture programs 8+' },
];

export default function BusinessUpdatesPage() {
  const [filter, setFilter] = useState<'all' | 'ongoing' | 'milestone' | 'completed'>('all');
  const [deptFilter, setDeptFilter] = useState<string>('all');

  const depts = ['all', ...Array.from(new Set(PROJECTS.map(p => p.department)))];
  const filtered = PROJECTS.filter(p => {
    const matchStatus = filter === 'all' || p.status === filter;
    const matchDept = deptFilter === 'all' || p.department === deptFilter;
    return matchStatus && matchDept;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-brand-100 rounded-xl flex items-center justify-center">
          <Rocket size={18} className="text-brand-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900">Business Updates</h1>
          <p className="text-slate-500 text-sm">Project wins, team milestones, and organizational impact</p>
        </div>
      </div>

      {/* Key metrics banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'ARR Achieved', value: '₹48Cr', sub: '+67% YoY', color: 'from-emerald-500 to-teal-500' },
          { label: 'Features Shipped', value: '47', sub: 'This quarter', color: 'from-brand-500 to-brand-600' },
          { label: 'New Customers', value: '14', sub: 'Enterprise logos', color: 'from-amber-500 to-orange-500' },
          { label: 'Platform Uptime', value: '99.97%', sub: 'Q1 2026', color: 'from-rose-500 to-pink-500' },
        ].map(m => (
          <div key={m.label} className={`card p-4 bg-gradient-to-br ${m.color} border-0 text-white`}>
            <p className="text-2xl font-bold">{m.value}</p>
            <p className="text-xs font-medium mt-0.5 opacity-90">{m.label}</p>
            <p className="text-[10px] mt-1 opacity-70">{m.sub}</p>
          </div>
        ))}
      </div>

      {/* Dept impact overview */}
      <div className="card p-4">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={16} className="text-brand-600" />
          <h2 className="section-title text-base">Department Impact Overview</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {DEPT_STATS.map(d => (
            <div key={d.dept} className="bg-slate-50 rounded-xl p-3 border border-slate-100">
              <div className="flex items-center gap-2 mb-2">
                <span className={`badge ${DEPT_COLORS[d.dept] || 'bg-slate-100 text-slate-600'}`}>{d.dept}</span>
              </div>
              <p className="text-xs text-slate-600">{d.impact}</p>
              <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                <span>{d.projects} projects</span>
                <span>{d.wins} wins</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 items-center">
        <div className="flex gap-1">
          {(['all', 'ongoing', 'milestone', 'completed'] as const).map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${filter === s ? 'bg-brand-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            >
              {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
        <div className="flex gap-1 overflow-x-auto">
          {depts.map(d => (
            <button
              key={d}
              onClick={() => setDeptFilter(d)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors flex-shrink-0 ${deptFilter === d ? 'bg-slate-800 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            >
              {d === 'all' ? '🏢 All Depts' : d}
            </button>
          ))}
        </div>
      </div>

      {/* Projects grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map(project => {
          const StatusIcon = STATUS_CONFIG[project.status].icon;
          return (
            <div key={project.id} className="card p-5 hover:shadow-card-hover transition-shadow">
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-800 text-sm leading-snug">{project.name}</h3>
                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <span className={`badge ${DEPT_COLORS[project.department] || 'bg-slate-100 text-slate-600'}`}>{project.department}</span>
                    <span className={`badge flex items-center gap-1 ${STATUS_CONFIG[project.status].color}`}>
                      <StatusIcon size={10} />
                      {STATUS_CONFIG[project.status].label}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">{project.description}</p>

              {/* Impact */}
              <div className="mt-3 p-2.5 bg-emerald-50 rounded-lg border border-emerald-100">
                <p className="text-xs text-emerald-700 flex items-start gap-1.5">
                  <Zap size={11} className="mt-0.5 flex-shrink-0" />
                  <span>{project.impact}</span>
                </p>
              </div>

              {/* Metrics */}
              {project.metrics && project.metrics.length > 0 && (
                <div className="flex gap-3 mt-3 flex-wrap">
                  {project.metrics.map(m => (
                    <div key={m.label} className="text-center">
                      <p className="text-sm font-bold text-slate-800">{m.value}</p>
                      <p className="text-[10px] text-slate-400">{m.label}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Team */}
              <div className="flex items-center gap-1.5 mt-3">
                <Users size={12} className="text-slate-400" />
                <div className="flex -space-x-1.5">
                  {project.teamIds.slice(0, 5).map(uid => {
                    const u = getUserById(uid);
                    return <img key={uid} src={u?.avatar} alt={u?.name} className="w-5 h-5 rounded-full border border-white" title={u?.name} />;
                  })}
                  {project.teamIds.length > 5 && (
                    <span className="w-5 h-5 rounded-full bg-slate-200 border border-white text-[8px] flex items-center justify-center font-semibold text-slate-600">
                      +{project.teamIds.length - 5}
                    </span>
                  )}
                </div>
                <span className="text-xs text-slate-400">{project.teamIds.length} members</span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mt-2.5">
                {project.tags.map(t => <span key={t} className="tag">#{t}</span>)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
