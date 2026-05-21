import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Eye, EyeOff, LogIn } from 'lucide-react';

const QUICK_LOGINS = [
  { email: 'arjun@connecthq.com', password: 'employee123', label: 'Arjun Mehta', role: 'Admin/CEO', color: 'bg-rose-100 text-rose-700 border-rose-200' },
  { email: 'priya@connecthq.com', password: 'hr123', label: 'Priya Sharma', role: 'HR', color: 'bg-purple-100 text-purple-700 border-purple-200' },
  { email: 'rohan@connecthq.com', password: 'employee123', label: 'Rohan Kapoor', role: 'Manager', color: 'bg-amber-100 text-amber-700 border-amber-200' },
  { email: 'sneha@connecthq.com', password: 'employee123', label: 'Sneha Reddy', role: 'Employee', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
];

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e?: React.FormEvent, qEmail?: string, qPass?: string) => {
    e?.preventDefault();
    const loginEmail = qEmail || email;
    const loginPass = qPass || password;

    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 500));
    const ok = login(loginEmail, loginPass);
    setLoading(false);

    if (ok) {
      navigate('/dashboard');
    } else {
      setError('Invalid email or password. Try a quick login below.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-brand-900 to-slate-900 flex items-center justify-center p-4">
      {/* Decorative orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-brand-600 rounded-2xl shadow-lg mb-4">
            <span className="text-white font-black text-2xl">C</span>
          </div>
          <h1 className="text-2xl font-bold text-white">ConnectHQ</h1>
          <p className="text-slate-400 text-sm mt-1">Your Corporate Intranet Platform</p>
        </div>

        {/* Login card */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 shadow-2xl">
          <h2 className="text-lg font-semibold text-white mb-5">Sign in to your account</h2>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Email address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@connecthq.com"
                className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Your password"
                  className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-rose-400 text-xs bg-rose-500/10 rounded-lg px-3 py-2">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading || !email || !password}
              className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold py-2.5 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn size={16} />
                  Sign In
                </>
              )}
            </button>
          </form>

          {/* Quick logins */}
          <div className="mt-6">
            <p className="text-xs text-slate-400 text-center mb-3">— Quick Login (Demo) —</p>
            <div className="grid grid-cols-2 gap-2">
              {QUICK_LOGINS.map(q => (
                <button
                  key={q.email}
                  onClick={() => handleLogin(undefined, q.email, q.password)}
                  className={`p-2.5 rounded-xl border text-left transition-all hover:scale-[1.02] ${q.color}`}
                >
                  <p className="text-xs font-semibold">{q.label}</p>
                  <p className="text-[10px] opacity-70">{q.role}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-center text-slate-500 text-xs mt-4">
          ConnectHQ Internal Platform · All rights reserved
        </p>
      </div>
    </div>
  );
}
