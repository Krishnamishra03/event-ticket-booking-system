import { useState } from 'react';
import { Lock, Mail, Ticket, User as UserIcon } from 'lucide-react';
import { api } from '../api/client';
import type { User } from '../types';

interface AuthViewProps {
  onAuthSuccess: (token: string, user: User) => void;
}

export function AuthView({ onAuthSuccess }: AuthViewProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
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
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F9FAFB] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#E5E7EB] bg-white p-8 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#111827] text-white">
            <Ticket className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#111827]">EventBook</h1>
            <p className="text-sm text-[#6B7280]">
              {mode === 'login'
                ? 'Sign in to book and manage tickets'
                : 'Create your attendee account'}
            </p>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-2 rounded-xl bg-[#F9FAFB] p-1 border border-[#E5E7EB]">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`rounded-lg py-2 text-sm font-medium transition-colors ${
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
            className={`rounded-lg py-2 text-sm font-medium transition-colors ${
              mode === 'register'
                ? 'bg-[#111827] text-white shadow-sm'
                : 'text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            Register
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#111827]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#374151]">
                Full Name
              </label>
              <div className="relative">
                <UserIcon className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#6B7280]" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Krishna Mishra"
                  className="w-full rounded-lg border border-[#D1D5DB] bg-white py-2.5 pl-9 pr-3 text-sm text-[#111827] placeholder-[#6B7280] focus:border-[#111827] focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#374151]">
              Email Address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#6B7280]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-[#D1D5DB] bg-white py-2.5 pl-9 pr-3 text-sm text-[#111827] placeholder-[#6B7280] focus:border-[#111827] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#374151]">
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#6B7280]" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-[#D1D5DB] bg-white py-2.5 pl-9 pr-3 text-sm text-[#111827] placeholder-[#6B7280] focus:border-[#111827] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#111827] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#374151] disabled:cursor-not-allowed disabled:bg-[#D1D5DB] disabled:text-[#6B7280]"
          >
            {loading
              ? 'Please wait...'
              : mode === 'login'
              ? 'Sign In'
              : 'Create Account'}
          </button>
        </form>

        <div className="mt-6 border-t border-[#E5E7EB] pt-5">
          <p className="mb-2.5 text-xs font-medium uppercase tracking-wider text-[#6B7280]">
            Quick Demo Access
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => fillDemo('user')}
              className="rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-xs font-medium text-[#374151] transition-colors hover:bg-[#E5E7EB] hover:text-[#111827]"
            >
              Demo User
            </button>
            <button
              type="button"
              onClick={() => fillDemo('admin')}
              className="rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-xs font-medium text-[#374151] transition-colors hover:bg-[#E5E7EB] hover:text-[#111827]"
            >
              Demo Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
