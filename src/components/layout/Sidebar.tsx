import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Megaphone, Trophy, Users, CalendarDays,
  BookOpen, Image, MessageSquare, BarChart2, Crown, Rocket,
  LogOut, Settings, X, Network, ChevronRight
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';

const NAV_ITEMS = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/leadership', icon: Crown, label: 'Leadership Corner' },
  { to: '/announcements', icon: Megaphone, label: 'Announcements' },
  { to: '/business', icon: Rocket, label: 'Business Updates' },
  { to: '/recognition', icon: Trophy, label: 'Recognition' },
  { to: '/people', icon: Users, label: 'People' },
  { to: '/org-chart', icon: Network, label: 'Org Chart' },
  { to: '/calendar', icon: CalendarDays, label: 'Calendar' },
  { to: '/knowledge', icon: BookOpen, label: 'Knowledge Hub' },
  { to: '/gallery', icon: Image, label: 'Gallery' },
  { to: '/forum', icon: MessageSquare, label: 'Forum' },
  { to: '/leaderboard', icon: BarChart2, label: 'Leaderboard' },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useApp();
  const navigate = useNavigate();

  const canAccessAdmin = user?.role === 'hr' || user?.role === 'admin';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-slate-900 z-50 flex flex-col
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto
      `}>
        {/* Logo */}
        <div className="flex items-center justify-between px-4 py-5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-none">ConnectHQ</p>
              <p className="text-slate-400 text-xs mt-0.5">Internal Platform</p>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
            <X size={18} />
          </button>
        </div>

        {/* User info */}
        <div className="px-4 py-3 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <img src={user?.avatar} alt={user?.name} className="w-8 h-8 rounded-full" />
            <div className="min-w-0">
              <p className="text-white text-sm font-medium truncate">{user?.name}</p>
              <p className="text-slate-400 text-xs truncate">{user?.designation}</p>
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <span className={`badge text-xs ${
              user?.role === 'admin' ? 'bg-rose-500/20 text-rose-300' :
              user?.role === 'hr' ? 'bg-purple-500/20 text-purple-300' :
              user?.role === 'manager' ? 'bg-amber-500/20 text-amber-300' :
              'bg-brand-500/20 text-brand-300'
            }`}>
              {user?.role?.toUpperCase()}
            </span>
            <span className="text-slate-500 text-xs">{user?.department}</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto scrollbar-thin px-3 py-3 space-y-0.5">
          {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={16} />
              <span>{label}</span>
              <ChevronRight size={14} className="ml-auto opacity-0 group-hover:opacity-100" />
            </NavLink>
          ))}

          {canAccessAdmin && (
            <div className="pt-3 border-t border-white/10 mt-3">
              <p className="text-xs text-slate-500 uppercase tracking-wider px-3 mb-2 font-medium">Admin</p>
              <NavLink
                to="/admin"
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              >
                <Settings size={16} />
                <span>Admin Console</span>
              </NavLink>
            </div>
          )}
        </nav>

        {/* Bottom */}
        <div className="px-3 py-3 border-t border-white/10">
          <div className="flex items-center justify-between px-3 py-2">
            <div className="text-xs text-slate-500">
              <span className="text-brand-400 font-semibold">{user?.points}</span> pts
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-slate-400 hover:text-rose-400 text-xs transition-colors"
            >
              <LogOut size={14} />
              Sign out
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
