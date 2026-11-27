import { useEffect } from 'react';
import api from '../api/client';
import AttendanceMarkup from './Attendance.markup';

export default function Attendance() {
  useEffect(() => {
    const cleanups = [];
    const listen = (el, type, fn) => {
      if (!el) return;
      el.addEventListener(type, fn);
      cleanups.push(() => el.removeEventListener(type, fn));
    };

    const search = document.getElementById('employeeSearchInput');
    const tbody = document.getElementById('attendanceTableBody');

    listen(search, 'input', (event) => {
      const query = event.target.value.toLowerCase().trim();
      tbody?.querySelectorAll('tr').forEach((row) => {
        row.style.display = (row.innerText || '').toLowerCase().includes(query) ? '' : 'none';
      });
    });

    // Replace the static "Present" counter with the MongoDB aggregate when available.
    api.employees()
      .then((employees) => {
        if (!Array.isArray(employees) || !employees.length) return;
        const present = employees.filter((e) => e.present).length;
        const presentCard = document.querySelectorAll('.font-headline-xl')[1];
        if (presentCard) presentCard.textContent = String(present);
      })
      .catch(() => { /* demo mode */ });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return <AttendanceMarkup />;
}
