import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Megaphone, Trophy, Users, CalendarDays } from 'lucide-react';

const MOBILE_NAV = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Home' },
  { to: '/announcements', icon: Megaphone, label: 'Updates' },
  { to: '/recognition', icon: Trophy, label: 'Kudos' },
  { to: '/people', icon: Users, label: 'People' },
  { to: '/calendar', icon: CalendarDays, label: 'Calendar' },
];

export default function MobileNav() {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 z-30 flex">
      {MOBILE_NAV.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex-1 flex flex-col items-center justify-center py-2 text-xs font-medium transition-colors ${
              isActive ? 'text-brand-600' : 'text-slate-400 hover:text-slate-600'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
              <span className="mt-0.5">{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
