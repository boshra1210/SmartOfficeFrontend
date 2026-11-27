import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';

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

export default function Layout() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
        </header>

        <main className="relative pt-14 w-full min-h-screen bg-surface">
          <div className="page-enter">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
