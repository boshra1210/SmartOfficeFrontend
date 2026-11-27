import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Overview from './pages/Overview';
import Offices from './pages/Offices';
import OfficeDetail from './pages/OfficeDetail';
import LightingControl from './pages/LightingControl';
import Temperature from './pages/Temperature';
import Attendance from './pages/Attendance';
import ActivityHistory from './pages/ActivityHistory';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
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
