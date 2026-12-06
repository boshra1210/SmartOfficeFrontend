// Single place where the React app talks to the Express / MongoDB API.
// Default points to local backend; override with VITE_API_URL for deployed environments.
const BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '');
const TOKEN_KEY = 'nexus_token';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

async function request(path, options = {}) {
  const token = getToken();
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    ...options,
  });

  let payload;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok || payload?.success === false) {
    throw new Error(payload?.message || `Request failed (${response.status})`);
  }

  return payload?.data !== undefined ? payload.data : payload;
}

export const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: 'POST', body: JSON.stringify(body || {}) }),
  patch: (path, body) => request(path, { method: 'PATCH', body: JSON.stringify(body || {}) }),
  delete: (path) => request(path, { method: 'DELETE' }),

  raw: (path, options) => fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  }).then((res) => res.json()),
  health: () => request('/health'),
  dashboard: () => request('/dashboard'),
  counts: () => request('/counts'),

  login: (data) => request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  me: () => request('/auth/me'),
  updateMe: (data) => request('/auth/me', { method: 'PATCH', body: JSON.stringify(data) }),
  logout: () => { setToken(null); },

  offices: () => request('/offices'),
  office: (id) => request(`/offices/${id}`),
  createOffice: (data) => request('/offices', { method: 'POST', body: JSON.stringify(data) }),
  updateOffice: (id, data) => request(`/offices/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  toggleRelay: (id, data) => request(`/offices/${id}/relay`, { method: 'POST', body: JSON.stringify(data) }),
  calibrateOffice: (id, data) => request(`/offices/${id}/calibrate`, { method: 'POST', body: JSON.stringify(data) }),
  deleteOffice: (id) => request(`/offices/${id}`, { method: 'DELETE' }),

  employees: () => request('/employees'),
  scanBadge: (id) => request(`/employees/${id}/scan`, { method: 'POST' }),

  activities: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/activities${qs ? `?${qs}` : ''}`);
  },
  addActivity: (data) => request('/activities', { method: 'POST', body: JSON.stringify(data) }),
  simulateActivity: (kind) => request('/activities/simulate', { method: 'POST', body: JSON.stringify({ kind }) }),
  clearActivities: () => request('/activities', { method: 'DELETE' }),

  telemetry: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/telemetry${qs ? `?${qs}` : ''}`);
  },
  telemetryHistory: (hours = 24) => request(`/telemetry/history?hours=${hours}`),
  officeTelemetry: (id) => request(`/telemetry/office/${id}`),
  ingestTelemetry: (data) => request('/telemetry', { method: 'POST', body: JSON.stringify(data) }),

  masterLights: (on) => request('/lighting/master', { method: 'POST', body: JSON.stringify({ on }) }),
  lightingMode: (mode) => request('/lighting/mode', { method: 'POST', body: JSON.stringify({ mode }) }),
  setpoint: (officeId, value) => request('/temperature/setpoint', { method: 'POST', body: JSON.stringify({ officeId, value }) }),
  calibrateSensor: (sensorId, offset) => request('/temperature/calibrate', { method: 'POST', body: JSON.stringify({ sensorId, offset }) }),
  seed: () => request('/seed', { method: 'POST' }),
};

// Local display fallback so the screens still look right if the API is offline.
export async function fetchWithFallback(fetcher, fallback) {
  try {
    return { data: await fetcher(), online: true };
  } catch (error) {
    console.warn('[api] using local fallback:', error.message);
    return { data: fallback, online: false };
  }
}

export default api;
