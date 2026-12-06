import { useEffect, useMemo, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { io } from 'socket.io-client';
import api from '../api/client';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const OFFICE_ID = '101';
const SOCKET_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/api\/?$/, '');

const fallbackOffice = {
  officeId: '101',
  code: 'OFF-101',
  name: 'Executive Boardroom',
  floor: 'FL-01',
  node: 'ESP32-Node-01',
  temperature: 22.4,
  humidity: 46,
  status: 'Normal',
  lightOn: false,
  occupants: 0,
  roster: 6,
  lead: 'Sarah Jenkins',
  lastSeen: new Date().toISOString(),
};

function fmtTime(value) {
  if (!value) return '-';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '-';
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function fmtDateTime(value) {
  if (!value) return '-';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '-';
  return d.toLocaleString();
}

export default function Overview() {
  const [office, setOffice] = useState(fallbackOffice);
  const [readings, setReadings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toggling, setToggling] = useState(false);
  const [live, setLive] = useState(false);

  const load = async ({ silent = false } = {}) => {
    if (!silent) setLoading(true);
    try {
      const [officeData, telemetryData] = await Promise.all([
        api.office(OFFICE_ID),
        api.officeTelemetry(OFFICE_ID),
      ]);
      setOffice(officeData || fallbackOffice);
      const list = Array.isArray(telemetryData) ? telemetryData : [];
      // API returns newest first; chart needs chronological order.
      setReadings([...list].reverse());
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to load office data');
      setOffice((prev) => prev || fallbackOffice);
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    const socket = io(SOCKET_URL, {
      transports: ['websocket', 'polling'],
      query: { officeId: OFFICE_ID },
    });

    socket.on('connect', () => {
      setLive(true);
      socket.emit('office:join', OFFICE_ID);
    });
    socket.on('disconnect', () => setLive(false));
    socket.on('connect_error', () => setLive(false));

    socket.on('office:update', (payload) => {
      if (!payload) return;
      const id = String(payload.officeId || '');
      if (id && id !== OFFICE_ID) return;
      setOffice((prev) => ({ ...(prev || {}), ...payload }));
    });

    socket.on('telemetry:new', (reading) => {
      if (!reading) return;
      const id = String(reading.officeId || '');
      if (id && id !== OFFICE_ID) return;
      setReadings((prev) => {
        const next = [...prev, reading];
        return next.length > 100 ? next.slice(next.length - 100) : next;
      });
      // Keep top cards in sync even if office:update is missed.
      setOffice((prev) => ({
        ...(prev || {}),
        temperature: reading.temperature ?? prev?.temperature,
        humidity: reading.humidity ?? prev?.humidity,
        lightOn: typeof reading.lightOn === 'boolean' ? reading.lightOn : prev?.lightOn,
        lastSeen: reading.timestamp || reading.createdAt || prev?.lastSeen,
      }));
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const stats = useMemo(() => {
    const temps = readings
      .map((r) => Number(r.temperature))
      .filter((n) => Number.isFinite(n));
    const current = Number.isFinite(Number(office?.temperature))
      ? Number(office.temperature)
      : (temps.length ? temps[temps.length - 1] : null);
    const min = temps.length ? Math.min(...temps) : null;
    const max = temps.length ? Math.max(...temps) : null;
    const avg = temps.length ? temps.reduce((a, b) => a + b, 0) / temps.length : null;
    return { current, min, max, avg, count: temps.length };
  }, [readings, office]);

  const chartData = useMemo(() => {
    const labels = readings.map((r) => fmtTime(r.timestamp || r.createdAt));
    const temps = readings.map((r) => Number(r.temperature));
    return {
      labels,
      datasets: [
        {
          label: 'Temperature (°C)',
          data: temps,
          borderColor: '#5D7F99',
          backgroundColor: 'rgba(93, 127, 153, 0.18)',
          pointBackgroundColor: '#344C60',
          pointBorderColor: '#344C60',
          pointRadius: 2,
          pointHoverRadius: 4,
          tension: 0.35,
          fill: true,
        },
      ],
    };
  }, [readings]);

  const chartOptions = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: { boxWidth: 12, color: '#475467' },
      },
      title: {
        display: true,
        text: `Office ${OFFICE_ID} Temperature History`,
        color: '#101828',
        font: { size: 14, weight: '600' },
      },
      tooltip: {
        callbacks: {
          label: (ctx) => ` ${ctx.parsed.y?.toFixed?.(1) ?? ctx.parsed.y} °C`,
        },
      },
    },
    scales: {
      x: {
        ticks: { color: '#667085', maxTicksLimit: 10 },
        grid: { color: 'rgba(16,24,40,0.06)' },
        title: { display: true, text: 'Time', color: '#667085' },
      },
      y: {
        ticks: {
          color: '#667085',
          callback: (v) => `${v}°C`,
        },
        grid: { color: 'rgba(16,24,40,0.06)' },
        title: { display: true, text: 'Temperature (°C)', color: '#667085' },
        suggestedMin: stats.min !== null ? Math.floor(stats.min - 1) : 18,
        suggestedMax: stats.max !== null ? Math.ceil(stats.max + 1) : 30,
      },
    },
  }), [stats.min, stats.max]);

  const handleToggleLight = async () => {
    setToggling(true);
    try {
      const next = !office.lightOn;
      const updated = await api.toggleRelay(OFFICE_ID, { on: next });
      setOffice((prev) => ({ ...(prev || {}), ...(updated || {}), lightOn: next }));
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to toggle light');
    } finally {
      setToggling(false);
    }
  };

  const statusTone = (status) => {
    if (status === 'Warning: Heat' || status === 'Critical') return 'bg-error-container text-on-error-container';
    if (status === 'Standby' || status === 'Offline') return 'bg-surface-container text-secondary';
    return 'bg-surface-container-highest text-on-primary-fixed';
  };

  return (
    <div className="px-space-md sm:px-margin-desktop py-space-md flex flex-col gap-space-lg max-w-[1400px] mx-auto w-full">
      <div className="bg-surface-container-lowest rounded-xl p-space-md sm:p-space-lg shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
        <div className="flex flex-col gap-space-xs">
          <div className="flex flex-wrap items-center gap-space-sm">
            <span className="font-code-sm text-code-sm text-secondary uppercase tracking-wider font-semibold">
              {office.code || `OFF-${OFFICE_ID}`} // {office.node || 'ESP32 Node'}
            </span>
            <span className={`inline-flex items-center gap-1 px-space-xs py-0.5 rounded-full text-label-sm font-label-sm ${statusTone(office.status)}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${office.status === 'Warning: Heat' || office.status === 'Critical' ? 'bg-error' : office.status === 'Standby' ? 'bg-outline' : 'bg-secondary-fixed-variant'}`}></span>
              {office.status || 'Normal'}
            </span>
            <span className={`inline-flex items-center gap-1 px-space-xs py-0.5 rounded-full text-label-sm font-label-sm ${live ? 'bg-surface-container-highest text-on-primary-fixed' : 'bg-surface-container text-secondary'}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${live ? 'bg-secondary-fixed-variant' : 'bg-outline'}`}></span>
              {live ? 'Live (Socket)' : 'Offline'}
            </span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
            Office {OFFICE_ID} Dashboard
          </h1>
          <p className="font-body-md text-body-md text-secondary">
            {office.name || 'Office 1'} — real-time monitoring and temperature statistics for a single office.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-space-sm">
          <button
            type="button"
            onClick={() => load()}
            className="px-space-md py-2 rounded bg-surface-container text-on-surface font-label-md text-label-md hover:bg-surface-container-high transition-colors"
          >
            Refresh
          </button>
          <button
            type="button"
            onClick={handleToggleLight}
            disabled={toggling}
            className={`px-space-md py-2 rounded font-label-md text-label-md transition-colors shadow-sm disabled:opacity-60 ${
              office.lightOn
                ? 'bg-primary-container text-inverse-on-surface hover:opacity-90'
                : 'bg-primary text-on-primary hover:bg-primary-container'
            }`}
          >
            {toggling ? 'Updating...' : office.lightOn ? 'Turn Light OFF' : 'Turn Light ON'}
          </button>
        </div>
      </div>

      {error && (
        <div className="px-space-md py-2 rounded bg-error-container/40 text-error font-body-sm text-body-sm">
          {error} (showing latest available data)
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-desktop">
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Current Temperature</span>
            <div className="w-8 h-8 rounded bg-surface-container-low flex items-center justify-center text-on-surface">
              <span className="material-symbols-outlined text-lg">device_thermostat</span>
            </div>
          </div>
          <div className="mt-space-sm flex items-baseline gap-space-xs">
            <span className="font-headline-xl text-headline-xl text-on-surface">
              {stats.current !== null ? stats.current.toFixed(1) : '--'}
            </span>
            <span className="font-headline-sm text-headline-sm text-secondary">°C</span>
          </div>
          <p className="font-body-sm text-body-sm text-secondary mt-1">Live value from Office {OFFICE_ID}</p>
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Humidity</span>
            <div className="w-8 h-8 rounded bg-surface-container-low flex items-center justify-center text-on-surface">
              <span className="material-symbols-outlined text-lg">humidity_percentage</span>
            </div>
          </div>
          <div className="mt-space-sm flex items-baseline gap-space-xs">
            <span className="font-headline-xl text-headline-xl text-on-surface">
              {office?.humidity !== undefined && office?.humidity !== null ? Number(office.humidity).toFixed(0) : '--'}
            </span>
            <span className="font-headline-sm text-headline-sm text-secondary">%</span>
          </div>
          <p className="font-body-sm text-body-sm text-secondary mt-1">Current ambient humidity</p>
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Occupancy</span>
            <div className="w-8 h-8 rounded bg-surface-container-low flex items-center justify-center text-on-surface">
              <span className="material-symbols-outlined text-lg">group</span>
            </div>
          </div>
          <div className="mt-space-sm flex items-baseline gap-space-xs">
            <span className="font-headline-xl text-headline-xl text-on-surface">{office?.occupants ?? 0}</span>
            <span className="font-label-md text-label-md text-secondary">/ {office?.roster ?? 0}</span>
          </div>
          <p className="font-body-sm text-body-sm text-secondary mt-1">People present in office</p>
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Lighting</span>
            <div className="w-8 h-8 rounded bg-surface-container-low flex items-center justify-center text-on-surface">
              <span className="material-symbols-outlined text-lg">{office?.lightOn ? 'lightbulb' : 'light_off'}</span>
            </div>
          </div>
          <div className="mt-space-sm flex items-baseline gap-space-xs">
            <span className="font-headline-xl text-headline-xl text-on-surface">{office?.lightOn ? 'ON' : 'OFF'}</span>
          </div>
          <p className="font-body-sm text-body-sm text-secondary mt-1">Relay / LED state for Office {OFFICE_ID}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-gutter-desktop">
        <div className="xl:col-span-2 bg-surface-container-lowest rounded-xl p-space-md sm:p-space-lg shadow-sm">
          <div className="flex items-center justify-between mb-space-md gap-space-sm">
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">Temperature Statistic (Chart.js)</h2>
              <p className="font-body-sm text-body-sm text-secondary">
                Temperature readings for Office {OFFICE_ID} from telemetry data.
              </p>
            </div>
            <span className="font-code-sm text-code-sm text-secondary bg-surface-container-low px-2 py-1 rounded">
              {stats.count} readings
            </span>
          </div>

          <div className="h-[340px] sm:h-[380px]">
            {readings.length > 0 ? (
              <Line data={chartData} options={chartOptions} />
            ) : (
              <div className="h-full rounded-lg bg-surface-container-low flex items-center justify-center text-center p-space-lg">
                <div>
                  <span className="material-symbols-outlined text-4xl text-secondary">monitoring</span>
                  <p className="font-body-md text-body-md text-secondary mt-space-sm">
                    No temperature telemetry yet for Office {OFFICE_ID}.
                  </p>
                  <p className="font-body-sm text-body-sm text-secondary mt-1">
                    When the ESP32 sends sensor data, the chart will appear here automatically.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-space-md sm:p-space-lg shadow-sm flex flex-col gap-space-md">
          <div>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">Office 1 Statistics</h2>
            <p className="font-body-sm text-body-sm text-secondary">Summary based on recorded temperature readings.</p>
          </div>

          <div className="grid grid-cols-2 gap-space-sm">
            <div className="rounded-lg bg-surface-container-low p-space-sm">
              <div className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">Average</div>
              <div className="font-headline-md text-headline-md text-on-surface mt-1">
                {stats.avg !== null ? `${stats.avg.toFixed(1)}°C` : '--'}
              </div>
            </div>
            <div className="rounded-lg bg-surface-container-low p-space-sm">
              <div className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">Readings</div>
              <div className="font-headline-md text-headline-md text-on-surface mt-1">{stats.count}</div>
            </div>
            <div className="rounded-lg bg-surface-container-low p-space-sm">
              <div className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">Min Temp</div>
              <div className="font-headline-md text-headline-md text-on-surface mt-1">
                {stats.min !== null ? `${stats.min.toFixed(1)}°C` : '--'}
              </div>
            </div>
            <div className="rounded-lg bg-surface-container-low p-space-sm">
              <div className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">Max Temp</div>
              <div className="font-headline-md text-headline-md text-on-surface mt-1">
                {stats.max !== null ? `${stats.max.toFixed(1)}°C` : '--'}
              </div>
            </div>
          </div>

          <div className="border-t border-surface-container pt-space-md flex flex-col gap-space-sm">
            <div className="flex items-center justify-between gap-space-sm">
              <span className="font-label-sm text-label-sm text-secondary">Office</span>
              <span className="font-body-sm text-body-sm text-on-surface font-semibold">{office.name || `Office ${OFFICE_ID}`}</span>
            </div>
            <div className="flex items-center justify-between gap-space-sm">
              <span className="font-label-sm text-label-sm text-secondary">Office ID</span>
              <span className="font-code-sm text-code-sm text-on-surface">{office.officeId || OFFICE_ID}</span>
            </div>
            <div className="flex items-center justify-between gap-space-sm">
              <span className="font-label-sm text-label-sm text-secondary">Device / Node</span>
              <span className="font-code-sm text-code-sm text-on-surface">{office.node || 'ESP32'}</span>
            </div>
            <div className="flex items-center justify-between gap-space-sm">
              <span className="font-label-sm text-label-sm text-secondary">Last update</span>
              <span className="font-body-sm text-body-sm text-on-surface">{fmtDateTime(office.lastSeen || readings[readings.length - 1]?.timestamp)}</span>
            </div>
          </div>

          <div className={`rounded-lg p-space-sm ${stats.current !== null && stats.current >= 30 ? 'bg-error-container/50 text-error' : 'bg-surface-container-low text-secondary'}`}>
            <div className="font-label-sm text-label-sm uppercase tracking-wider">Status note</div>
            <p className="font-body-sm text-body-sm mt-1">
              {stats.current === null
                ? 'Waiting for sensor data from Office 1.'
                : stats.current >= 30
                  ? `High temperature detected (${stats.current.toFixed(1)}°C).`
                  : `Temperature is within normal range (${stats.current.toFixed(1)}°C).`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
