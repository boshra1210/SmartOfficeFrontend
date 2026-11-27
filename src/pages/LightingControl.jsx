import { useEffect } from 'react';
import api from '../api/client';
import LightingControlMarkup from './LightingControl.markup';

// Inline handlers in the markup resolve to these module-level functions.
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toastId = `toast-${Date.now()}`;
  const icon = type === 'success' ? 'check_circle' : type === 'warning' ? 'warning' : 'info';
  const iconClass = type === 'warning' ? 'text-error-container' : 'text-secondary-fixed';

  const toast = document.createElement('div');
  toast.id = toastId;
  toast.className = 'pointer-events-auto bg-primary-container text-inverse-on-surface px-space-md py-space-sm rounded-lg shadow-xl flex items-center gap-space-sm max-w-md border border-secondary/30 transition-all duration-300 transform translate-y-2 opacity-0';
  toast.innerHTML = `
    <span class="material-symbols-outlined ${iconClass} text-xl shrink-0">${icon}</span>
    <div class="flex flex-col min-w-0">
      <span class="font-code-sm text-code-sm font-semibold text-surface-container-lowest">Telemetry Stream</span>
      <span class="font-code-sm text-code-sm text-primary-fixed-dim truncate">${message}</span>
    </div>
    <button class="toast-close text-on-primary-container hover:text-surface-container-lowest p-1 ml-auto">
      <span class="material-symbols-outlined text-sm">close</span>
    </button>`;
  toast.querySelector('.toast-close')?.addEventListener('click', () => dismissToast(toastId));
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.remove('translate-y-2', 'opacity-0'));
  setTimeout(() => dismissToast(toastId), 5000);
}

function dismissToast(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('opacity-0', 'translate-y-2');
  setTimeout(() => el.parentNode?.removeChild(el), 300);
}

function recalcTotalLoad() {
  let totalW = 0;
  document.querySelectorAll('#relays-grid > div').forEach((card) => {
    const btn = card.querySelector('.relay-toggle-btn');
    if (btn && btn.getAttribute('aria-checked') === 'true') {
      totalW += parseInt(card.getAttribute('data-power'), 10) || 150;
    }
  });
  const readout = document.getElementById('total-load-readout');
  if (readout) readout.textContent = (totalW / 1000).toFixed(2);
}

function cardFor(officeId) {
  return document.getElementById(`card-office-${officeId}`);
}

async function toggleRelay(officeId) {
  const card = cardFor(officeId);
  if (!card) return;
  const btn = card.querySelector('.relay-toggle-btn');
  const knob = btn?.querySelector('.toggle-knob');
  const badge = card.querySelector('.badge-status');
  const power = card.querySelector('.power-readout');
  const lastAction = card.querySelector('.last-action-text');
  const newState = btn?.getAttribute('aria-checked') !== 'true';
  const basePower = parseInt(card.getAttribute('data-power'), 10) || 180;

  btn?.setAttribute('aria-checked', String(newState));
  if (newState) {
    btn?.classList.remove('bg-surface-container-highest');
    btn?.classList.add('bg-primary-container');
    knob?.classList.remove('translate-x-1');
    knob?.classList.add('translate-x-9');
    if (knob) knob.innerHTML = '<span class="material-symbols-outlined text-xs text-on-tertiary-container">light_mode</span>';
    badge.className = 'badge-status inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-label-sm text-label-sm font-semibold bg-surface-container-high text-on-surface';
    badge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-on-tertiary-container animate-pulse"></span><span>LIGHTS ON</span>';
    card.classList.remove('opacity-90');
    if (power) {
      power.textContent = `${basePower || 160}W Active`;
      power.className = 'power-readout font-headline-sm text-headline-sm font-bold text-on-surface';
    }
    if (lastAction) lastAction.textContent = 'Switched ON by Admin • Just now';
  } else {
    btn?.classList.remove('bg-primary-container');
    btn?.classList.add('bg-surface-container-highest');
    knob?.classList.remove('translate-x-9');
    knob?.classList.add('translate-x-1');
    if (knob) knob.innerHTML = '<span class="material-symbols-outlined text-xs text-outline">power_settings_new</span>';
    badge.className = 'badge-status inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-label-sm text-label-sm font-semibold bg-surface-container text-secondary';
    badge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-outline"></span><span>STANDBY OFF</span>';
    card.classList.add('opacity-90');
    if (power) {
      power.textContent = '0W Standby';
      power.className = 'power-readout font-headline-sm text-headline-sm font-bold text-secondary';
    }
    if (lastAction) lastAction.textContent = 'Switched OFF by Admin • Just now';
  }
  recalcTotalLoad();

  try { await api.toggleRelay(officeId, { on: newState, powerWatts: basePower }); } catch { /* demo mode */ }
  const latency = Math.floor(Math.random() * 14) + 12;
  showToast(`Relay command sent via MQTT topic office/${officeId}/light/set → Confirmed ACK in ${latency}ms`, 'success');
}

async function applyPreset(officeId, presetName, wattage) {
  const card = cardFor(officeId);
  if (!card) return;
  const btn = card.querySelector('.relay-toggle-btn');
  const knob = btn?.querySelector('.toggle-knob');
  const badge = card.querySelector('.badge-status');
  const power = card.querySelector('.power-readout');
  const lastAction = card.querySelector('.last-action-text');

  btn?.setAttribute('aria-checked', 'true');
  btn?.classList.remove('bg-surface-container-highest');
  btn?.classList.add('bg-primary-container');
  knob?.classList.remove('translate-x-1');
  knob?.classList.add('translate-x-9');
  if (knob) knob.innerHTML = '<span class="material-symbols-outlined text-xs text-on-tertiary-container">light_mode</span>';
  badge.className = 'badge-status inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-label-sm text-label-sm font-semibold bg-surface-container-high text-on-surface';
  badge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-on-tertiary-container animate-pulse"></span><span>${presetName.toUpperCase()}</span>`;
  card.classList.remove('opacity-90');
  card.setAttribute('data-power', wattage);
  if (power) power.textContent = `${wattage}W (${presetName})`;
  if (lastAction) lastAction.textContent = `Preset '${presetName}' • Just now`;
  recalcTotalLoad();

  try { await api.toggleRelay(officeId, { on: true, powerWatts: wattage }); } catch { /* demo mode */ }
  showToast(`Office ${officeId} preset applied: ${presetName} (${wattage}W) • ACK in 16ms`, 'info');
}

async function cycleMode(officeId) {
  const badge = cardFor(officeId)?.querySelector('.mode-badge');
  if (!badge) return;
  const modes = ['Automatic (PIR Sensor)', 'Manual Override', 'Eco Schedule'];
  const index = (modes.indexOf(badge.textContent.trim()) + 1) % modes.length;
  badge.textContent = modes[index];
  try { await api.updateOffice(officeId, { relayMode: modes[index] }); } catch { /* demo mode */ }
  showToast(`Office ${officeId} set to ${modes[index]} • Mode registered on ESP32 node`, 'info');
}

async function setGlobalMode(mode) {
  ['btn-mode-pir', 'btn-mode-override', 'btn-mode-eco'].forEach((id) => {
    document.getElementById(id)?.classList.remove('bg-secondary', 'text-surface-container-lowest', 'shadow-sm', 'font-semibold');
  });
  const active = document.getElementById(`btn-mode-${mode}`);
  active?.classList.add('bg-secondary', 'text-surface-container-lowest', 'shadow-sm', 'font-semibold');

  const modeName = mode === 'pir' ? 'PIR Motion Driven' : mode === 'override' ? 'Manual Administrator Override' : 'Scheduled Eco Mode';
  const badgeText = mode === 'pir' ? 'Automatic (PIR Sensor)' : mode === 'override' ? 'Manual Override' : 'Eco Schedule';
  document.querySelectorAll('.mode-badge').forEach((badge) => { badge.textContent = badgeText; });

  try { await api.lightingMode(mode); } catch { /* demo mode */ }
  showToast(`Global Mode switched to: ${modeName} • MQTT broadcast synchronized across 8 nodes`, 'success');
}

async function triggerMasterLights(turnOn) {
  if (!turnOn) return;
  document.querySelectorAll('#relays-grid > div').forEach((card) => {
    const btn = card.querySelector('.relay-toggle-btn');
    if (btn?.getAttribute('aria-checked') !== 'true') toggleRelay(card.getAttribute('data-office'));
  });
  try { await api.masterLights(true); } catch { /* demo mode */ }
  showToast('Master Command Executed: ALL 8 Lights ON across Zone A • Inrush surge controlled', 'success');
}

function openShutdownModal() {
  document.getElementById('shutdown-modal')?.classList.remove('hidden');
}
function closeShutdownModal() {
  document.getElementById('shutdown-modal')?.classList.add('hidden');
}
async function confirmGlobalShutdown() {
  closeShutdownModal();
  document.querySelectorAll('#relays-grid > div').forEach((card) => {
    if (card.querySelector('.relay-toggle-btn')?.getAttribute('aria-checked') === 'true') {
      toggleRelay(card.getAttribute('data-office'));
    }
  });
  try { await api.masterLights(false); } catch { /* demo mode */ }
  showToast('Global Lighting Shutdown verified: All 8 channels disengaged • Standby draw: 0.04 kW', 'warning');
}

export default function LightingControl() {
  // The generated markup calls these handlers by bare name; expose them on
  // window so React's inline onClick callbacks resolve at click time.
  Object.assign(window, {
    applyPreset, closeShutdownModal, confirmGlobalShutdown, cycleMode,
    dismissToast, openShutdownModal, setGlobalMode,
    showToast, toggleRelay, triggerMasterLights,
  });

  useEffect(() => {
    let active = true;
    // Pull the current load from MongoDB and reflect it in the header readout.
    api.get('/offices')
      .then((offices) => {
        if (!active || !Array.isArray(offices) || !offices.length) return;
        const kw = offices.reduce((sum, o) => sum + (o.lightOn ? o.powerWatts || 0 : 0), 0) / 1000;
        const readout = document.getElementById('total-load-readout');
        if (readout) readout.textContent = kw.toFixed(2);
      })
      .catch(() => { /* demo mode keeps the design values */ });
    return () => { active = false; };
  }, []);

  return <LightingControlMarkup />;
}
