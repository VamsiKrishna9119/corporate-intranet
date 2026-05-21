import { Outlet, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import MobileNav from './MobileNav';

export default function Layout() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <Navbar />
        <main className="flex-1 overflow-y-auto scrollbar-thin pb-16 lg:pb-0">
          <div className="max-w-7xl mx-auto px-4 py-6 animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
      <MobileNav />
      <Toaster position="top-right" toastOptions={{ className: 'text-sm' }} />
    </div>
  );
}
