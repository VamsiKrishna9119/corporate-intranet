import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Notification } from '../types';

interface AppContextType {
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
  notifications: Notification[];
  unreadCount: number;
  markAllRead: () => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: 'n1', type: 'recognition', title: 'You received an appreciation!', message: 'Rohan Kapoor appreciated your work on the data pipeline project', read: false, createdAt: '2026-05-20T10:00:00Z', link: '/recognition' },
  { id: 'n2', type: 'announcement', title: 'New company announcement', message: 'ConnectHQ 2.0 has officially launched!', read: false, createdAt: '2026-05-21T09:00:00Z', link: '/announcements' },
  { id: 'n3', type: 'event', title: 'Event reminder', message: 'Monthly Leadership Connect is tomorrow at 3 PM', read: false, createdAt: '2026-05-27T09:00:00Z', link: '/calendar' },
  { id: 'n4', type: 'comment', title: 'New comment on your post', message: 'Arjun Mehta commented on your forum post', read: true, createdAt: '2026-05-19T14:00:00Z', link: '/forum' },
  { id: 'n5', type: 'recognition', title: 'New appreciation post', message: 'Aditya was recognized by Sneha. Check it out!', read: true, createdAt: '2026-05-12T10:00:00Z', link: '/recognition' },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [searchOpen, setSearchOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <AppContext.Provider value={{ sidebarOpen, setSidebarOpen, notifications, unreadCount, markAllRead, searchOpen, setSearchOpen }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
