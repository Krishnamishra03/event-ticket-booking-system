import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Ticket,
  User as UserIcon
} from 'lucide-react';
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
  const [showPassword, setShowPassword] = useState(false);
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
    <div className="grid min-h-screen bg-[#FBF6ED] text-[#111110] lg:grid-cols-2">
      {/* Left Rounded Concert Photo Panel (Desktop) */}
      <div className="hidden p-5 lg:flex lg:p-7">
        <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-3xl bg-[#111110] p-10 text-white shadow-md">
          <img
            src="/images/auth-concert.jpg"
            alt="Concert audience facing stage with warm orange spotlights"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111110]/95 via-[#111110]/60 to-[#111110]/45" />

          {/* Top Brand */}
          <div className="relative z-10 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF4D00] text-white shadow-sm">
              <Ticket className="h-5 w-5" />
            </span>
            <span className="font-archivo text-xl tracking-tight text-white">
              EventBook
            </span>
          </div>

          {/* Lower Half Copy */}
          <div className="relative z-10 max-w-md space-y-5">
            <h1 className="font-archivo text-4xl leading-[1.08] tracking-tight text-white">
              Your next live{' '}
              <span className="block italic text-[#FF4D00]">show awaits.</span>
            </h1>

            <p className="text-base leading-relaxed text-[#F5EFE6]">
              Discover events, book seats, and manage your tickets in one place.
            </p>

            <ul className="space-y-2.5 pt-1 text-sm font-medium text-white">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF4D00]" />
                <span>Live seat availability</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF4D00]" />
                <span>Instant booking confirmation.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Right Authentication Form Panel */}
      <div className="flex flex-col items-center justify-center px-4 py-8 sm:px-8 lg:py-12">
        <div className="w-full max-w-md">
          {/* Compact Brand Header on Smaller Screens */}
          <div className="mb-6 flex items-center gap-2.5 lg:hidden">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF4D00] text-white shadow-xs">
              <Ticket className="h-5 w-5" />
            </span>
            <span className="font-archivo text-lg tracking-tight text-[#111110]">
              EventBook
            </span>
          </div>

          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="mb-4 inline-flex items-center gap-1.5 rounded-lg py-1 text-xs font-semibold text-[#6F6A61] transition-colors hover:text-[#111110] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to home</span>
            </button>
          )}

          <div className="rounded-3xl border border-[#E7DED0] bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6">
              <h2 className="font-archivo text-2xl tracking-tight text-[#111110]">
                {mode === 'login' ? 'Welcome back' : 'Create your account'}
              </h2>
              <p className="mt-1.5 text-sm text-[#6F6A61]">
                {mode === 'login'
                  ? 'Sign in to explore events and manage your bookings.'
                  : 'Register as an attendee to start booking tickets.'}
              </p>
            </div>

            {/* Sign in / Register Switch with Soft Peach Active State */}
            <div
              role="tablist"
              aria-label="Authentication mode"
              className="mb-6 grid grid-cols-2 rounded-xl border border-[#E7DED0] bg-[#FBF6ED] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className={`rounded-lg py-2 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] ${
                  mode === 'login'
                    ? 'bg-[#FCECE3] text-[#111110] shadow-xs ring-1 ring-[#FF4D00]/25'
                    : 'text-[#6F6A61] hover:text-[#111110]'
                }`}
              >
                Sign in
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                onClick={() => {
                  setMode('register');
                  setError('');
                }}
                className={`rounded-lg py-2 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] ${
                  mode === 'register'
                    ? 'bg-[#FCECE3] text-[#111110] shadow-xs ring-1 ring-[#FF4D00]/25'
                    : 'text-[#6F6A61] hover:text-[#111110]'
                }`}
              >
                Register
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-4 rounded-xl border border-[#FF4D00]/40 bg-[#FCECE3] px-4 py-3 text-sm font-medium text-[#111110]"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="mb-1.5 block text-xs font-semibold text-[#111110]"
                  >
                    Full name
                  </label>
                  <div className="relative">
                    <UserIcon className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#6F6A61]" />
                    <input
                      id="auth-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Krishna Mishra"
                      className="w-full rounded-xl border border-[#E7DED0] bg-[#FBF6ED]/50 py-2.5 pl-10 pr-3.5 text-sm text-[#111110] placeholder-[#6F6A61] transition-colors focus:border-[#FF4D00] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="mb-1.5 block text-xs font-semibold text-[#111110]"
                >
                  Email address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#6F6A61]" />
                  <input
                    id="auth-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#E7DED0] bg-[#FBF6ED]/50 py-2.5 pl-10 pr-3.5 text-sm text-[#111110] placeholder-[#6F6A61] transition-colors focus:border-[#FF4D00] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="mb-1.5 block text-xs font-semibold text-[#111110]"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#6F6A61]" />
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-[#E7DED0] bg-[#FBF6ED]/50 py-2.5 pl-10 pr-10 text-sm text-[#111110] placeholder-[#6F6A61] transition-colors focus:border-[#FF4D00] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-2.5 top-2 rounded-lg p-1 text-[#6F6A61] transition-colors hover:text-[#111110] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF4D00] py-3 text-sm font-bold text-[#111110] shadow-xs transition-colors hover:bg-[#E04300] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111110] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-[#DFD5C5] disabled:text-[#6F6A61]"
              >
                <span>
                  {loading
                    ? 'Please wait...'
                    : mode === 'login'
                    ? 'Sign in'
                    : 'Create account'}
                </span>
                {!loading && <ArrowRight className="h-4 w-4" />}
              </button>
            </form>

            {/* Try a demo */}
            <div className="mt-6 border-t border-[#EFE7DA] pt-5">
              <p className="mb-3 text-xs font-semibold text-[#6F6A61]">
                Try a demo
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => fillDemo('user')}
                  className="rounded-xl border border-[#DFD5C5] bg-white px-3 py-2.5 text-xs font-semibold text-[#111110] transition-colors hover:border-[#111110] hover:bg-[#FBF6ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00]"
                >
                  Demo User
                </button>
                <button
                  type="button"
                  onClick={() => fillDemo('admin')}
                  className="rounded-xl border border-[#DFD5C5] bg-white px-3 py-2.5 text-xs font-semibold text-[#111110] transition-colors hover:border-[#111110] hover:bg-[#FBF6ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00]"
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
