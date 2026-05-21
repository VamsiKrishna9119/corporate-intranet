import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Search, Bell, X, Check } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { USERS } from '../../data';
import { formatDistanceToNow } from 'date-fns';

const notificationIcons: Record<string, string> = {
  recognition: '🏆',
  announcement: '📢',
  comment: '💬',
  mention: '@',
  event: '📅',
  system: '⚙️',
};

export default function Navbar() {
  const { user } = useAuth();
  const { setSidebarOpen, notifications, unreadCount, markAllRead, searchOpen, setSearchOpen } = useApp();
  const [showNotifs, setShowNotifs] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const notifRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifs(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const searchResults = searchQuery.length > 1
    ? USERS.filter(u =>
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.designation.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  return (
    <header className="h-14 bg-white border-b border-slate-100 flex items-center justify-between px-4 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
        >
          <Menu size={20} />
        </button>
        <div className="text-slate-300 hidden sm:block text-sm font-medium">
          Good {new Date().getHours() < 12 ? '☀️ Morning' : new Date().getHours() < 17 ? '🌤️ Afternoon' : '🌙 Evening'}, <span className="text-slate-700">{user?.name?.split(' ')[0]}</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Search */}
        <div className="relative">
          {searchOpen ? (
            <div className="flex items-center gap-2">
              <div className="relative">
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search people, posts..."
                  className="input w-56 sm:w-72 pr-8 text-sm py-1.5"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400">
                    <X size={14} />
                  </button>
                )}
                {searchResults.length > 0 && (
                  <div className="absolute top-full mt-1 w-full bg-white rounded-xl shadow-xl border border-slate-100 py-1 z-50">
                    {searchResults.map(u => (
                      <button
                        key={u.id}
                        onClick={() => { navigate(`/people/${u.id}`); setSearchOpen(false); setSearchQuery(''); }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 hover:bg-slate-50 text-left"
                      >
                        <img src={u.avatar} alt={u.name} className="w-7 h-7 rounded-full" />
                        <div>
                          <p className="text-sm font-medium text-slate-800">{u.name}</p>
                          <p className="text-xs text-slate-500">{u.designation}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button onClick={() => { setSearchOpen(false); setSearchQuery(''); }} className="text-slate-500 hover:text-slate-700">
                <X size={18} />
              </button>
            </div>
          ) : (
            <button onClick={() => setSearchOpen(true)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500">
              <Search size={18} />
            </button>
          )}
        </div>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setShowNotifs(!showNotifs)}
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 relative"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifs && (
            <div className="absolute right-0 top-full mt-1 w-80 bg-white rounded-xl shadow-xl border border-slate-100 py-1 z-50 animate-slide-up">
              <div className="flex items-center justify-between px-4 py-2 border-b border-slate-100">
                <span className="font-semibold text-sm text-slate-800">Notifications</span>
                {unreadCount > 0 && (
                  <button onClick={markAllRead} className="text-xs text-brand-600 hover:text-brand-700 flex items-center gap-1">
                    <Check size={12} /> Mark all read
                  </button>
                )}
              </div>
              <div className="max-h-72 overflow-y-auto scrollbar-thin">
                {notifications.map(n => (
                  <button
                    key={n.id}
                    onClick={() => { navigate(n.link || '/dashboard'); setShowNotifs(false); }}
                    className={`w-full text-left px-4 py-2.5 hover:bg-slate-50 flex items-start gap-3 ${!n.read ? 'bg-brand-50/50' : ''}`}
                  >
                    <span className="text-base mt-0.5">{notificationIcons[n.type]}</span>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm ${!n.read ? 'font-semibold text-slate-800' : 'text-slate-700'}`}>{n.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{n.message}</p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {formatDistanceToNow(new Date(n.createdAt), { addSuffix: true })}
                      </p>
                    </div>
                    {!n.read && <span className="w-2 h-2 bg-brand-500 rounded-full mt-1.5 flex-shrink-0" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Avatar */}
        <button
          onClick={() => navigate(`/people/${user?.id}`)}
          className="flex items-center gap-2 hover:bg-slate-50 rounded-lg px-2 py-1 transition-colors"
        >
          <img src={user?.avatar} alt={user?.name} className="w-7 h-7 rounded-full" />
          <span className="text-sm font-medium text-slate-700 hidden sm:block">{user?.name?.split(' ')[0]}</span>
        </button>
      </div>
    </header>
  );
}
