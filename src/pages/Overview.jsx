import { useEffect } from 'react';
import api, { fetchWithFallback } from '../api/client';
import { fallbackDashboard, fallbackOffices } from '../data/fallback';
import OverviewMarkup from './Overview.markup';

export default function Overview() {
  useEffect(() => {
    const cleanups = [];
    const listen = (el, type, fn) => {
      if (!el) return;
      el.addEventListener(type, fn);
      cleanups.push(() => el.removeEventListener(type, fn));
    };

    let offices = fallbackOffices;

    // Hydrate the four summary cards from the /api/dashboard aggregate.
    fetchWithFallback(api.dashboard, fallbackDashboard).then(({ data }) => {
      offices = data.offices || fallbackOffices;
      const headline = document.querySelectorAll('.font-headline-xl');
      const values = [
        data.totalOffices,
        data.employeesPresent,
        data.averageTemperature,
        data.activeLights,
      ];
      values.forEach((value, index) => {
        if (headline[index] && value !== undefined && !Number.isNaN(value)) {
          headline[index].firstChild
            ? (headline[index].firstChild.nodeValue = String(value))
            : (headline[index].textContent = String(value));
        }
      });

      if (data.currentLoadKW !== undefined && headline[4]) {
        headline[4].innerHTML = `${data.currentLoadKW} <span className="font-body-md text-body-md text-secondary">kW</span>`;
      }
    });

    // Relay toggles -> POST /api/offices/:id/relay
    document.querySelectorAll('.node-toggle').forEach((btn, index) => {
      listen(btn, 'click', async (event) => {
        event.stopPropagation();
        const checked = btn.getAttribute('aria-checked') === 'true';
        btn.setAttribute('aria-checked', String(!checked));
        btn.classList.toggle('bg-primary-container', !checked);
        btn.classList.toggle('justify-end', !checked);
        btn.classList.toggle('bg-surface-container-highest', checked);
        btn.classList.toggle('justify-start', checked);

        const office = offices[index];
        if (office) {
          try { await api.toggleRelay(office.officeId, { on: !checked }); }
          catch (err) { console.warn('[api] relay update failed', err.message); }
        }
      });
    });

    // "Toggle All" switches every relay off, then persists master state.
    listen(document.getElementById('toggleAllLights'), 'click', async () => {
      document.querySelectorAll('.node-toggle').forEach((btn) => {
        btn.setAttribute('aria-checked', 'false');
        btn.classList.remove('bg-primary-container', 'justify-end');
        btn.classList.add('bg-surface-container-highest', 'justify-start');
      });
      try { await api.masterLights(false); }
      catch { /* demo mode */ }
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return <OverviewMarkup />;
}
