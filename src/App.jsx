import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import api, { getToken, setToken } from './api/client';
import Layout from './components/Layout';
import Login from './pages/Login';
import Overview from './pages/Overview';
import Offices from './pages/Offices';
import OfficeDetail from './pages/OfficeDetail';
import LightingControl from './pages/LightingControl';
import Temperature from './pages/Temperature';
import Attendance from './pages/Attendance';
import ActivityHistory from './pages/ActivityHistory';

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      setChecking(false);
      return;
    }
    api.me()
      .then((me) => setUser(me))
      .catch(() => {
        setToken(null);
      })
      .finally(() => setChecking(false));
  }, []);

  const handleAuth = (payload) => {
    setToken(payload.token);
    setUser(payload.user);
  };

  const handleLogout = () => {
    api.logout();
    setUser(null);
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="flex items-center gap-space-sm text-secondary font-body-md text-body-md">
          <span className="w-2.5 h-2.5 rounded-full bg-secondary-fixed animate-ping" />
          <span>Connecting to NexusIoT...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login onAuth={handleAuth} />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout user={user} onLogout={handleLogout} onUserUpdate={setUser} />}>
          <Route index element={<Overview />} />
          <Route path="offices" element={<Offices />} />
          <Route path="offices/:id" element={<OfficeDetail />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="lighting" element={<LightingControl />} />
          <Route path="temperature" element={<Temperature />} />
          <Route path="activity" element={<ActivityHistory />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
