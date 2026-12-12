import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Lock, Mail, ShieldCheck, Sparkles, Ticket, User as UserIcon } from 'lucide-react';
import { api } from '../api/client';
import type { User } from '../types';

interface AuthViewProps {
  initialMode?: 'login' | 'register';
  onBack?: () => void;
  onAuthSuccess: (token: string, user: User) => void;
}

export function AuthView({
  initialMode = 'login',
  onBack,
  onAuthSuccess
}: AuthViewProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res =
        mode === 'login'
          ? await api.login({ email, password })
          : await api.register({ name, email, password });
      onAuthSuccess(res.token, res.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (role: 'user' | 'admin') => {
    setMode('login');
    setError('');
    if (role === 'admin') {
      setEmail('admin@eventbook.com');
      setPassword('Admin@123');
    } else {
      setEmail('user@eventbook.com');
      setPassword('User@123');
    }
  };

  return (
    <div className="grid min-h-screen bg-[#F9FAFB] lg:grid-cols-2">
      {/* Left Architectural Showcase Panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-[#111827] p-12 text-white lg:flex">
        <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#374151]/40 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#111827] shadow-sm">
            <Ticket className="h-6 w-6" />
          </div>
          <div>
            <span className="font-display text-xl font-bold tracking-tight">
              EventBook
            </span>
            <p className="text-xs uppercase tracking-widest text-[#D1D5DB]">
              Ticketing Platform
            </p>
          </div>
        </div>

        <div className="relative z-10 max-w-md space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#374151] bg-[#374151]/40 px-3.5 py-1.5 text-xs font-medium text-[#E5E7EB]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Instant seat reservation &amp; live inventory</span>
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight">
            Seamless access to concerts, summits &amp; live theatre.
          </h1>
          <p className="text-base leading-relaxed text-[#D1D5DB]">
            Reserve verified seats in seconds with atomic inventory guarantees,
            real-time pricing, and effortless self-service cancellations.
          </p>

          <div className="space-y-3 pt-2 text-sm text-[#E5E7EB]">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-4 w-4 text-[#D1D5DB]" />
              <span>Real-time seat availability with instant confirmation</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-4 w-4 text-[#D1D5DB]" />
              <span>Filter by venue, category, date range, and budget</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-4 w-4 text-[#D1D5DB]" />
              <span>Dedicated Admin Studio for event &amp; capacity control</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-[#374151] pt-6 text-xs text-[#6B7280]">
          <span>EventBook Platform</span>
          <span className="font-mono text-[#D1D5DB]">JWT · SQLite · ACID</span>
        </div>
      </div>

      {/* Right Auth Form Panel */}
      <div className="flex flex-col items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] transition-colors hover:text-[#111827]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </button>
          )}
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#111827] text-white">
              <Ticket className="h-5 w-5" />
            </div>
            <span className="font-display text-xl font-bold text-[#111827]">
              EventBook
            </span>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-8 shadow-sm">
            <div className="mb-6">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#111827]">
                {mode === 'login' ? 'Welcome back' : 'Create your account'}
              </h2>
              <p className="mt-1 text-sm text-[#6B7280]">
                {mode === 'login'
                  ? 'Sign in to explore upcoming events and manage bookings.'
                  : 'Register as an attendee to start booking tickets.'}
              </p>
            </div>

            <div className="mb-6 grid grid-cols-2 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-1">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className={`rounded-lg py-2 text-sm font-medium transition-all ${
                  mode === 'login'
                    ? 'bg-[#111827] text-white shadow-sm'
                    : 'text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError('');
                }}
                className={`rounded-lg py-2 text-sm font-medium transition-all ${
                  mode === 'register'
                    ? 'bg-[#111827] text-white shadow-sm'
                    : 'text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                Register
              </button>
            </div>

            {error && (
              <div className="mb-4 rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-4 py-3 text-sm font-medium text-[#111827]">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#374151]">
                    Full Name
                  </label>
                  <div className="relative">
                    <UserIcon className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#6B7280]" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Krishna Mishra"
                      className="w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] py-2.5 pl-10 pr-3.5 text-sm text-[#111827] placeholder-[#6B7280] transition-colors focus:border-[#111827] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#374151]">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#6B7280]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] py-2.5 pl-10 pr-3.5 text-sm text-[#111827] placeholder-[#6B7280] transition-colors focus:border-[#111827] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#374151]">
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#6B7280]" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] py-2.5 pl-10 pr-3.5 text-sm text-[#111827] placeholder-[#6B7280] transition-colors focus:border-[#111827] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#111827] py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#374151] disabled:cursor-not-allowed disabled:bg-[#D1D5DB] disabled:text-[#6B7280]"
              >
                <span>
                  {loading
                    ? 'Please wait...'
                    : mode === 'login'
                    ? 'Sign In'
                    : 'Create Account'}
                </span>
                {!loading && <ArrowRight className="h-4 w-4" />}
              </button>
            </form>

            <div className="mt-6 border-t border-[#E5E7EB] pt-5">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                One-Click Demo Credentials
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => fillDemo('user')}
                  className="rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2.5 text-xs font-semibold text-[#374151] transition-all hover:border-[#111827] hover:bg-white hover:text-[#111827]"
                >
                  Demo User
                </button>
                <button
                  type="button"
                  onClick={() => fillDemo('admin')}
                  className="rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2.5 text-xs font-semibold text-[#374151] transition-all hover:border-[#111827] hover:bg-white hover:text-[#111827]"
                >
                  Demo Admin
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
