import { useEffect } from 'react';
import api from '../api/client';
import ActivityHistoryMarkup from './ActivityHistory.markup';

export default function ActivityHistory() {
  useEffect(() => {
    const cleanups = [];
    const listen = (el, type, fn) => {
      if (!el) return;
      el.addEventListener(type, fn);
      cleanups.push(() => el.removeEventListener(type, fn));
    };

    const tbody = document.getElementById('events-tbody');
    const searchInput = document.getElementById('log-search-input');
    const typeFilter = document.getElementById('event-type-filter');
    const severityFilter = document.getElementById('severity-filter');
    const visibleCounter = document.getElementById('visible-row-count');
    const totalEl = document.getElementById('counter-total');

    const applyFilters = () => {
      const query = (searchInput?.value || '').toLowerCase().trim();
      const type = typeFilter?.value || 'ALL';
      const severity = severityFilter?.value || 'ALL';
      let visible = 0;
      tbody?.querySelectorAll('tr').forEach((row) => {
        const matches = (!query || (row.textContent || '').toLowerCase().includes(query))
          && (type === 'ALL' || row.getAttribute('data-type') === type)
          && (severity === 'ALL' || row.getAttribute('data-severity') === severity);
        row.style.display = matches ? '' : 'none';
        if (matches) visible += 1;
      });
      if (visibleCounter) visibleCounter.textContent = visible;
    };

    [searchInput, typeFilter, severityFilter].forEach((el, i) => {
      listen(el, i === 0 ? 'input' : 'change', applyFilters);
    });

    // Total count comes from MongoDB when the API is available.
    api.raw('/activities?limit=1')
      .then((result) => {
        if (totalEl && result?.total) totalEl.textContent = result.total.toLocaleString();
      })
      .catch(() => { /* demo mode */ });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return <ActivityHistoryMarkup />;
}
