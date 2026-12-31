'use client';

import { Suspense, useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get('next') || '/admin';
  const resetToken = searchParams.get('reset') || '';

  const [mode, setMode] = useState<'login' | 'forgot' | 'reset'>(resetToken ? 'reset' : 'login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [needs2FA, setNeeds2FA] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const res = await signIn('credentials', {
      email,
      password,
      totpCode: needs2FA ? totpCode : undefined,
      redirect: false,
    });

    setLoading(false);

    if (res?.error) {
      if (res.error.includes('2FA_REQUIRED') || res.code === '2FA_REQUIRED') {
        setNeeds2FA(true);
        setInfo('Enter your 6-digit authenticator code or recovery code.');
        return;
      }
      setError('Invalid credentials or verification code.');
      return;
    }

    router.push(nextPath.startsWith('/admin') ? nextPath : '/admin');
    router.refresh();
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    setLoading(true);
    const res = await fetch('/api/auth/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    setLoading(false);
    if (res.ok) {
      setInfo('If that admin email exists, a reset link has been sent.');
    } else {
      const data = await res.json();
      setError(data.error || 'Could not request reset.');
    }
  };

  const handleConfirmReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    setLoading(true);
    const res = await fetch('/api/auth/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: resetToken, newPassword }),
    });
    setLoading(false);
    const data = await res.json();
    if (res.ok) {
      setInfo('Password updated. You can now sign in.');
      setMode('login');
    } else {
      setError(data.error || 'Reset failed.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-canvas px-4 py-12">
      <div className="w-full max-w-md bg-[#0e1538] border border-slate-800 rounded-2xl p-8 shadow-2xl">
        <div className="mb-6">
          <Link href="/" className="font-mono text-xs text-accent hover:underline">
            &larr; Back to Portfolio
          </Link>
          <h1 className="font-display text-2xl font-bold text-white mt-3">
            {mode === 'login'
              ? 'Admin Sign In'
              : mode === 'forgot'
                ? 'Reset Admin Password'
                : 'Choose New Password'}
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Private administrator portal. Public registration is disabled.
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-xl bg-red-500/10 border border-red-500/30 p-3 text-xs text-red-300">
            {error}
          </div>
        )}
        {info && (
          <div className="mb-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3 text-xs text-emerald-300">
            {info}
          </div>
        )}

        {mode === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-xs font-mono text-slate-400 mb-1.5">
                Admin Email
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[var(--accent)]"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-mono text-slate-400 mb-1.5">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[var(--accent)]"
              />
            </div>

            {needs2FA && (
              <div>
                <label htmlFor="totpCode" className="block text-xs font-mono text-slate-400 mb-1.5">
                  2FA / Recovery Code
                </label>
                <input
                  id="totpCode"
                  type="text"
                  required
                  value={totpCode}
                  onChange={(e) => setTotpCode(e.target.value)}
                  placeholder="123456"
                  className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[var(--accent)]"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full py-2.5 rounded-xl disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>

            <div className="text-right">
              <button
                type="button"
                onClick={() => {
                  setMode('forgot');
                  setError('');
                  setInfo('');
                }}
                className="text-xs text-slate-400 hover:text-white"
              >
                Forgot password?
              </button>
            </div>
          </form>
        )}

        {mode === 'forgot' && (
          <form onSubmit={handleForgot} className="space-y-4">
            <div>
              <label htmlFor="reset-email" className="block text-xs font-mono text-slate-400 mb-1.5">
                Admin Email
              </label>
              <input
                id="reset-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[var(--accent)]"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full py-2.5 rounded-xl"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
            <button
              type="button"
              onClick={() => setMode('login')}
              className="text-xs text-slate-400 hover:text-white block mx-auto"
            >
              Back to Sign In
            </button>
          </form>
        )}

        {mode === 'reset' && (
          <form onSubmit={handleConfirmReset} className="space-y-4">
            <div>
              <label htmlFor="new-pw" className="block text-xs font-mono text-slate-400 mb-1.5">
                New Password (min 10 chars, upper/lower/number/symbol)
              </label>
              <input
                id="new-pw"
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[var(--accent)]"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full py-2.5 rounded-xl"
            >
              {loading ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-canvas" />}>
      <LoginForm />
    </Suspense>
  );
}
