import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Network, ChevronDown, ChevronRight } from 'lucide-react';
import { USERS } from '../data';
import type { User } from '../types';

type TreeNode = User & { children: TreeNode[] };

function buildTree(users: User[]): TreeNode[] {
  const map = new Map<string, TreeNode>();
  users.forEach(u => map.set(u.id, { ...u, children: [] }));
  const roots: TreeNode[] = [];
  map.forEach(node => {
    if (node.manager && map.has(node.manager)) {
      map.get(node.manager)!.children.push(node);
    } else {
      roots.push(node);
    }
  });
  return roots;
}

const ROLE_COLORS: Record<string, string> = {
  admin: 'border-rose-300 bg-rose-50',
  hr: 'border-purple-300 bg-purple-50',
  manager: 'border-amber-300 bg-amber-50',
  employee: 'border-slate-200 bg-white',
};

function OrgNode({ node, depth = 0 }: { node: TreeNode; depth?: number }) {
  const [expanded, setExpanded] = useState(depth < 2);
  const navigate = useNavigate();
  const hasChildren = node.children.length > 0;

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        {/* Card */}
        <div
          className={`border-2 rounded-xl p-3 w-40 cursor-pointer hover:shadow-md transition-all text-center ${ROLE_COLORS[node.role]}`}
          onClick={() => navigate(`/people/${node.id}`)}
        >
          <img src={node.avatar} alt={node.name} className="w-10 h-10 rounded-full mx-auto mb-1.5 border-2 border-white shadow-sm" />
          <p className="text-xs font-semibold text-slate-800 leading-snug">{node.name}</p>
          <p className="text-[10px] text-slate-500 mt-0.5 leading-snug line-clamp-2">{node.designation}</p>
          <span className="badge mt-1.5 text-[9px]" style={{ background: 'rgba(0,0,0,0.05)' }}>{node.department}</span>
        </div>

        {/* Expand toggle */}
        {hasChildren && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center z-10 shadow-sm hover:bg-slate-50 transition-colors"
          >
            {expanded ? <ChevronDown size={12} className="text-slate-500" /> : <ChevronRight size={12} className="text-slate-500" />}
          </button>
        )}
      </div>

      {/* Connector + children */}
      {hasChildren && expanded && (
        <div className="mt-6 flex flex-col items-center">
          <div className="w-px h-3 bg-slate-200" />
          <div className="flex items-start gap-6 relative">
            {/* Horizontal line */}
            {node.children.length > 1 && (
              <div
                className="absolute top-0 left-0 right-0 h-px bg-slate-200"
                style={{ top: 0 }}
              />
            )}
            {node.children.map((child) => (
              <div key={child.id} className="flex flex-col items-center">
                <div className="w-px h-3 bg-slate-200" />
                <OrgNode node={child} depth={depth + 1} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function OrgChartPage() {
  const [view, setView] = useState<'tree' | 'list'>('tree');
  const tree = buildTree(USERS);

  const DEPT_GROUPS = USERS.reduce((acc, u) => {
    if (!acc[u.department]) acc[u.department] = [];
    acc[u.department].push(u);
    return acc;
  }, {} as Record<string, User[]>);

  const navigate = useNavigate();

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-cyan-100 rounded-xl flex items-center justify-center">
            <Network size={18} className="text-cyan-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Organization Chart</h1>
            <p className="text-slate-500 text-sm">Understand the structure and reporting lines across ConnectHQ</p>
          </div>
        </div>
        <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
          {(['tree', 'list'] as const).map(v => (
            <button key={v} onClick={() => setView(v)} className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${view === v ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500'}`}>
              {v === 'tree' ? '🌳 Tree' : '📋 By Dept'}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-2 text-xs">
        {Object.entries(ROLE_COLORS).map(([role, cls]) => (
          <span key={role} className={`px-2.5 py-1 rounded-full border-2 font-medium ${cls}`}>
            {role.charAt(0).toUpperCase() + role.slice(1)}
          </span>
        ))}
      </div>

      {view === 'tree' ? (
        <div className="card p-6 overflow-x-auto">
          <div className="flex justify-center min-w-max">
            <div className="flex gap-12">
              {tree.map(root => (
                <OrgNode key={root.id} node={root} depth={0} />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {Object.entries(DEPT_GROUPS).map(([dept, members]) => (
            <div key={dept} className="card p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-slate-800">{dept}</h3>
                <span className="badge bg-slate-100 text-slate-600">{members.length} members</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {members.map(m => (
                  <div
                    key={m.id}
                    onClick={() => navigate(`/people/${m.id}`)}
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 cursor-pointer border border-slate-100 transition-colors"
                  >
                    <img src={m.avatar} alt={m.name} className="w-8 h-8 rounded-full flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-700 truncate">{m.name}</p>
                      <p className="text-[10px] text-slate-400 truncate">{m.designation}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
