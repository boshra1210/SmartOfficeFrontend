import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import api from '../api/client';

const navItems = [
  { to: '/', label: 'Overview', icon: 'dashboard', end: true },
  { to: '/offices', label: 'Offices', icon: 'domain' },
  { to: '/attendance', label: 'Attendance', icon: 'badge' },
  { to: '/lighting', label: 'Lighting Control', icon: 'lightbulb' },
  { to: '/temperature', label: 'Temperature', icon: 'device_thermostat' },
  { to: '/activity', label: 'Activity History', icon: 'history_toggle_off' },
  { to: '/offices/101', label: 'Office Detail', icon: 'analytics' },
];

const pathRedirects = {
  overview: '/',
  offices: '/offices',
  attendance: '/attendance',
  'lighting-control': '/lighting',
  'temperature-monitoring': '/temperature',
  'activity-history': '/activity',
  'office-detail': '/offices/101',
};

function initials(name) {
  return (name || 'U')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('') || 'U';
}

export default function Layout({ user, onLogout, onUserUpdate }) {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [draft, setDraft] = useState({ name: '', email: '', role: '', password: '' });
  const profileRef = useRef(null);

  useEffect(() => {
    const onDoc = (e) => {
      if (!profileRef.current?.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const openEdit = () => {
    setDraft({ name: user.name || '', email: user.email || '', role: user.role || '', password: '' });
    setError('');
    setEditOpen(true);
    setProfileOpen(false);
  };

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = { name: draft.name, email: draft.email, role: draft.role };
      if (draft.password) payload.password = draft.password;
      const updated = await api.updateMe(payload);
      onUserUpdate(updated);
      setEditOpen(false);
    } catch (err) {
      setError(err.message || 'Failed to update account');
    } finally {
      setSaving(false);
    }
  };

  // Original Stitch links use href="#" plus data-path. Route them with React Router.
  const handleMarkupClick = (event) => {
    setSidebarOpen(false);
    const anchor = event.target.closest('a[href="#"]');
    if (!anchor) return;
    event.preventDefault();

    const text = anchor.textContent || '';
    const row = anchor.closest('.office-row, .office-card');
    const rowId = (row?.getAttribute('data-id') || row?.getAttribute('data-office') || '').replace(/^OFF-/, '');
    const detailPath = /Inspect (Office|Node)/i.test(text)
      ? `/offices/${rowId || '101'}`
      : null;
    const target = detailPath || pathRedirects[anchor.getAttribute('data-path')]
      || (/Audit Log/i.test(text) ? '/activity' : null);
    if (target) navigate(target);
  };

  return (
    <div className="min-h-screen bg-surface" onClick={handleMarkupClick}>
      <aside
        className={`fixed left-0 top-0 h-full w-64 bg-primary-container text-inverse-on-surface z-50 flex flex-col shadow-sm transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-14 px-space-md flex items-center gap-space-sm border-b border-white/10">
          <span className="font-headline-sm text-headline-sm text-surface-container-lowest">NexusIoT</span>
          <span className="font-label-sm text-label-sm text-on-primary-container uppercase tracking-widest">Smart Office</span>
        </div>

        <nav className="flex flex-col gap-space-xs p-space-sm overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `flex items-center gap-space-sm px-space-md py-space-sm rounded transition-colors ${
                isActive
                  ? 'bg-surface-container text-on-surface font-headline-sm shadow-sm'
                  : 'text-inverse-on-surface/80 hover:bg-surface-container-high hover:text-on-surface font-body-md text-body-md'
              }`}
            >
              <span className="material-symbols-outlined text-xl shrink-0">{item.icon}</span>
              <span className="truncate">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto p-space-sm border-t border-white/10">
          <div className="flex items-center gap-space-sm px-space-sm py-space-xs rounded bg-white/5">
            <div className="w-9 h-9 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-label-md text-label-md font-semibold shrink-0">
              {initials(user.name)}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-body-sm font-body-sm text-surface-container-lowest truncate">{user.name}</div>
              <div className="text-[11px] text-on-primary-container truncate">{user.role || 'User'}</div>
            </div>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 bg-on-surface/30 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="lg:pl-64">
        <header className="fixed top-0 left-0 lg:left-64 right-0 h-14 bg-surface/95 backdrop-blur shadow-sm z-40 px-space-md sm:px-space-lg flex items-center gap-space-md">
          <button
            className="lg:hidden p-1.5 rounded text-on-surface hover:bg-surface-container-high"
            onClick={() => setSidebarOpen((v) => !v)}
            aria-label="Toggle navigation"
          >
            <span className="material-symbols-outlined text-xl">menu</span>
          </button>
          <Link to="/" className="flex items-baseline gap-space-xs no-underline min-w-0">
            <span className="font-headline-sm text-headline-sm text-on-surface truncate">NexusIoT</span>
            <span className="font-label-sm text-label-sm text-secondary hidden sm:inline truncate">Smart Office</span>
          </Link>

          <div className="ml-auto relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((v) => !v)}
              className="flex items-center gap-space-xs pl-1 pr-2 py-1 rounded-full hover:bg-surface-container-high transition-colors"
              aria-label="Open profile menu"
              aria-expanded={profileOpen}
            >
              <span className="w-8 h-8 rounded-full bg-primary-container text-surface-container-lowest flex items-center justify-center font-label-sm text-label-sm font-semibold">
                {initials(user.name)}
              </span>
              <span className="hidden sm:block font-label-md text-label-md text-on-surface max-w-[140px] truncate">{user.name}</span>
              <span className="material-symbols-outlined text-base text-secondary">expand_more</span>
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-full mt-2 w-72 bg-surface-container-lowest rounded-xl shadow-lg border border-surface-container overflow-hidden z-50">
                <div className="p-space-md flex items-center gap-space-sm bg-surface-container-low/50">
                  <div className="w-11 h-11 rounded-full bg-primary-container text-surface-container-lowest flex items-center justify-center font-headline-sm text-headline-sm font-semibold shrink-0">
                    {initials(user.name)}
                  </div>
                  <div className="min-w-0">
                    <div className="font-label-md text-label-md text-on-surface font-semibold truncate">{user.name}</div>
                    <div className="font-body-sm text-body-sm text-secondary truncate">{user.email}</div>
                    <div className="font-label-sm text-label-sm text-secondary truncate">{user.role || 'User'}</div>
                  </div>
                </div>
                <div className="p-space-xs flex flex-col">
                  <button
                    type="button"
                    onClick={openEdit}
                    className="w-full flex items-center gap-space-sm px-space-sm py-2 rounded-lg text-on-surface hover:bg-surface-container-low font-label-md text-label-md text-left"
                  >
                    <span className="material-symbols-outlined text-base text-secondary">manage_accounts</span>
                    <span>Edit account</span>
                  </button>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="w-full flex items-center gap-space-sm px-space-sm py-2 rounded-lg text-error hover:bg-error-container/30 font-label-md text-label-md text-left"
                  >
                    <span className="material-symbols-outlined text-base">logout</span>
                    <span>Log out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </header>

        <main className="relative pt-14 w-full min-h-screen bg-surface">
          <div className="page-enter">
            <Outlet />
          </div>
        </main>
      </div>

      {editOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-space-md bg-on-surface/40 backdrop-blur-sm">
          <div className="bg-surface-container-lowest rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="px-space-lg py-space-md border-b border-surface-container flex items-center justify-between">
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-secondary">manage_accounts</span>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">Edit account</h2>
              </div>
              <button type="button" onClick={() => setEditOpen(false)} className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={saveProfile} className="p-space-lg flex flex-col gap-space-md">
              <label className="flex flex-col gap-1">
                <span className="font-label-sm text-label-sm text-secondary">Full name</span>
                <input
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  className="h-10 px-space-sm rounded bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-secondary/30"
                  placeholder="Your name"
                  required
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label-sm text-label-sm text-secondary">Email</span>
                <input
                  type="email"
                  value={draft.email}
                  onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                  className="h-10 px-space-sm rounded bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-secondary/30"
                  placeholder="you@example.com"
                  required
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label-sm text-label-sm text-secondary">Role</span>
                <input
                  value={draft.role}
                  onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                  className="h-10 px-space-sm rounded bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-secondary/30"
                  placeholder="Role"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label-sm text-label-sm text-secondary">New password <span className="text-outline">(optional)</span></span>
                <input
                  type="password"
                  value={draft.password}
                  onChange={(e) => setDraft({ ...draft, password: e.target.value })}
                  className="h-10 px-space-sm rounded bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-secondary/30"
                  placeholder="Leave blank to keep current password"
                  minLength={draft.password ? 6 : undefined}
                />
              </label>
              {error && <div className="px-space-sm py-2 rounded bg-error-container/40 text-error font-body-sm text-body-sm">{error}</div>}
              <div className="flex items-center justify-end gap-space-sm pt-space-xs">
                <button type="button" onClick={() => setEditOpen(false)} className="px-space-md py-2 rounded font-label-md text-label-md bg-surface-container text-on-surface hover:bg-surface-container-high">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="px-space-md py-2 rounded font-label-md text-label-md bg-primary text-on-primary hover:bg-primary-container shadow-sm disabled:opacity-60">
                  {saving ? 'Saving...' : 'Save changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
