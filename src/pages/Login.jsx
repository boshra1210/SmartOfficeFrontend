import { useState } from 'react';
import api from '../api/client';

export default function Login({ onAuth }) {
  const [email, setEmail] = useState('admin@gmail.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = await api.login({ email, password });
      onAuth(payload);
    } catch (err) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-space-md">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-secondary-container/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary-container/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md bg-surface-container-lowest rounded-2xl shadow-xl border border-surface-container overflow-hidden">
        <div className="px-space-xl pt-space-xl pb-space-lg bg-primary-container text-inverse-on-surface">
          <div className="flex items-baseline gap-space-xs">
            <span className="font-headline-md text-headline-md text-surface-container-lowest">NexusIoT</span>
            <span className="font-label-sm text-label-sm text-on-primary-container uppercase tracking-widest">Smart Office</span>
          </div>
          <p className="font-body-md text-body-md text-inverse-on-surface/80 mt-space-sm">
            Sign in with your administrator account to access the dashboard.
          </p>
        </div>

        <div className="p-space-xl">
          <form onSubmit={submit} className="flex flex-col gap-space-md">
            <label className="flex flex-col gap-1">
              <span className="font-label-sm text-label-sm text-secondary">Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 px-space-sm rounded bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-secondary/30"
                placeholder="admin@gmail.com"
                autoComplete="email"
                required
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label-sm text-label-sm text-secondary">Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 px-space-sm rounded bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-secondary/30"
                placeholder="Enter password"
                autoComplete="current-password"
                required
              />
            </label>

            {error && (
              <div className="px-space-sm py-2 rounded bg-error-container/40 text-error font-body-sm text-body-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="h-11 mt-space-xs rounded bg-primary text-on-primary font-label-md text-label-md font-semibold hover:bg-primary-container shadow-sm transition-colors disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <p className="font-label-sm text-label-sm text-secondary mt-space-lg text-center">
            Admin access only.
          </p>
        </div>
      </div>
    </div>
  );
}
