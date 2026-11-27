import { useEffect } from 'react';
import api from '../api/client';
import { fallbackOffices } from '../data/fallback';
import OfficesMarkup from './Offices.markup';

// These functions are referenced by the inline onClick handlers in the generated markup.
let modalAction = null;

function showBackdrop(title, icon, html, action) {
  const backdrop = document.getElementById('modalBackdrop');
  const titleEl = document.getElementById('modalTitle');
  const iconEl = document.getElementById('modalIcon');
  const contentEl = document.getElementById('modalContent');
  if (!backdrop) return;
  if (titleEl) titleEl.innerHTML = title;
  if (iconEl) iconEl.textContent = icon;
  if (contentEl) contentEl.innerHTML = html;
  backdrop.classList.remove('hidden');
  modalAction = action;
}

function closeModal() {
  document.getElementById('modalBackdrop')?.classList.add('hidden');
  modalAction = null;
}

async function saveModalAction() {
  try {
    if (modalAction) await modalAction();
  } catch (err) {
    console.warn('[api] modal action failed', err.message);
  }
  closeModal();
}

function toggleView(type) {
  const table = document.getElementById('tableView');
  const card = document.getElementById('cardView');
  const tableBtn = document.getElementById('viewTableBtn');
  const cardBtn = document.getElementById('viewCardBtn');
  if (!table || !card) return;

  const isTable = type === 'table';
  table.classList.toggle('hidden', !isTable);
  card.classList.toggle('hidden', isTable);
  [tableBtn, cardBtn].forEach((btn, index) => {
    if (!btn) return;
    const active = (isTable && index === 0) || (!isTable && index === 1);
    btn.classList.toggle('bg-surface-container-lowest', active);
    btn.classList.toggle('text-on-surface', active);
    btn.classList.toggle('shadow-sm', active);
    btn.classList.toggle('text-secondary', !active);
  });
}

function filterTable() {
  const query = document.getElementById('officeSearch')?.value.toLowerCase() || '';
  const occupancy = document.getElementById('filterOccupancy')?.value || 'ALL';
  const lighting = document.getElementById('filterLighting')?.value || 'ALL';
  const floor = document.getElementById('filterFloor')?.value || 'ALL';

  let visible = 0;
  document.querySelectorAll('.office-row, .office-card').forEach((item) => {
    const matches = [query, occupancy, lighting, floor].every((_, i) => {
      const values = [
        [item.getAttribute('data-id'), item.getAttribute('data-name'), item.getAttribute('data-person')],
        [item.getAttribute('data-occupancy')],
        [item.getAttribute('data-lighting')],
        [item.getAttribute('data-floor')],
      ];
      const checks = [values[0].some((v) => (v || '').toLowerCase().includes(query)), values[1][0] === occupancy || occupancy === 'ALL', values[2][0] === lighting || lighting === 'ALL', values[3][0] === floor || floor === 'ALL'];
      return checks[i];
    });
    item.classList.toggle('hidden', !matches);
    if (matches && item.classList.contains('office-row')) visible += 1;
  });

  const counter = document.getElementById('visibleCount');
  if (counter) counter.textContent = visible;
}

async function toggleRelay(btn, officeId) {
  if (!btn) return;
  const stateSpan = btn.querySelector('.relay-state');
  const iconSpan = btn.querySelector('.material-symbols-outlined');
  const isOn = stateSpan?.innerText.trim() === 'ON';
  const next = !isOn;

  if (stateSpan) stateSpan.innerText = next ? 'ON' : 'OFF';
  btn.className = next
    ? 'px-2.5 py-1 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm flex items-center gap-1 shadow-sm transition-colors'
    : 'px-2.5 py-1 rounded bg-surface-container-high text-secondary font-label-sm text-label-sm flex items-center gap-1 transition-colors';
  if (iconSpan) iconSpan.innerText = next ? 'power' : 'power_off';
  btn.closest('.office-row, .office-card')?.setAttribute('data-lighting', next ? 'ON' : 'OFF');

  try {
    await api.toggleRelay(String(officeId).replace(/^OFF-/, ''), { on: next });
  } catch { /* demo mode: visual state still updates */ }
}

function openRegisterModal() {
  showBackdrop(
    'Register New Office Zone',
    'add_business',
    `<div class="space-y-space-sm text-left">
      <div><label class="block font-label-sm text-label-sm text-secondary mb-1">Office Name</label>
      <input id="newOfficeName" type="text" placeholder="e.g. Analytics Lab 4" class="w-full h-9 px-space-sm rounded bg-surface-container-low text-on-surface text-body-sm focus:outline-none"></div>
      <div class="grid grid-cols-2 gap-space-sm">
        <div><label class="block font-label-sm text-label-sm text-secondary mb-1">Office Identifier</label>
        <input id="newOfficeId" type="text" placeholder="#OFF-205" class="w-full h-9 px-space-sm rounded bg-surface-container-low text-on-surface text-body-sm focus:outline-none"></div>
        <div><label class="block font-label-sm text-label-sm text-secondary mb-1">Floor Level</label>
        <select id="newOfficeFloor" class="w-full h-9 px-space-sm rounded bg-surface-container-low text-on-surface text-body-sm focus:outline-none">
          <option>Floor 1</option><option>Floor 2</option></select></div>
      </div>
      <div><label class="block font-label-sm text-label-sm text-secondary mb-1">ESP32 Node IP / MAC</label>
      <input id="newOfficeNode" type="text" placeholder="192.168.1.205 (Node-09)" class="w-full h-9 px-space-sm rounded bg-surface-container-low text-on-surface text-body-sm focus:outline-none"></div>
    </div>`,
    async () => {
      const id = (document.getElementById('newOfficeId')?.value || '205').replace(/[^0-9]/g, '') || '205';
      await api.createOffice({
        officeId: id,
        name: document.getElementById('newOfficeName')?.value || `Office ${id}`,
        floor: document.getElementById('newOfficeFloor')?.value || 'Floor 1',
        node: document.getElementById('newOfficeNode')?.value || '',
      });
    }
  );
}

function openCalibrationModal(id, dhtLabel) {
  showBackdrop(
    `Calibrate Sensor &bull; ${id}`,
    'tune',
    `<div class="space-y-space-sm text-left">
      <p class="text-body-sm text-secondary">Sensor assigned: <strong class="text-on-surface">${dhtLabel}</strong> on GPIO Pin 4.</p>
      <div><label class="block font-label-sm text-label-sm text-secondary mb-1">Temperature Offset (&plusmn;&deg;C)</label>
      <input id="calibTemp" type="number" step="0.1" value="-0.2" class="w-full h-9 px-space-sm rounded bg-surface-container-low text-on-surface text-body-sm focus:outline-none"></div>
      <div><label class="block font-label-sm text-label-sm text-secondary mb-1">Humidity Calibration Drift (%)</label>
      <input id="calibHumidity" type="number" step="1" value="0" class="w-full h-9 px-space-sm rounded bg-surface-container-low text-on-surface text-body-sm focus:outline-none"></div>
      <div class="p-space-xs rounded bg-surface-container-low text-body-sm text-secondary">Offsets are stored on the ESP32 node.</div>
    </div>`,
    async () => api.calibrateOffice(String(id).replace(/^OFF-/, ''), {
      tempOffset: Number(document.getElementById('calibTemp')?.value || 0),
      humidityOffset: Number(document.getElementById('calibHumidity')?.value || 0),
    })
  );
}

function openRelayModal(id) {
  showBackdrop(
    `Configure Relay Pins &bull; ${id}`,
    'settings_input_component',
    `<div class="space-y-space-sm text-left">
      <p class="text-body-sm text-secondary">Map Omron relay coil lines to ESP32 physical pins.</p>
      <div class="space-y-2">
        <div class="flex items-center justify-between p-2 rounded bg-surface-container-low">
          <span class="text-body-sm text-on-surface font-medium">Relay 1 (Overhead LED):</span>
          <span class="font-code-sm text-code-sm bg-surface-container px-2 py-0.5 rounded text-on-surface">GPIO 26</span></div>
        <div class="flex items-center justify-between p-2 rounded bg-surface-container-low">
          <span class="text-body-sm text-on-surface font-medium">Relay 2 (HVAC Fan Coil):</span>
          <span class="font-code-sm text-code-sm bg-surface-container px-2 py-0.5 rounded text-on-surface">GPIO 27</span></div>
      </div>
    </div>`,
    null
  );
}

function openDetailsModal(id, name) {
  showBackdrop(
    `${name} (${id})`,
    'analytics',
    `<div class="space-y-space-sm text-left">
      <div class="grid grid-cols-2 gap-space-sm">
        <div class="p-space-sm bg-surface-container-low rounded"><span class="text-label-sm text-secondary block">Current Telemetry</span>
        <span class="font-headline-sm text-headline-sm text-on-surface mt-1 block">22.4&deg;C / 46% RH</span></div>
        <div class="p-space-sm bg-surface-container-low rounded"><span class="text-label-sm text-secondary block">PIR Motion Status</span>
        <span class="font-headline-sm text-headline-sm text-on-surface mt-1 block">Active (Trip: 4m ago)</span></div>
      </div>
      <div class="p-space-sm bg-surface-container-low rounded font-code-sm text-code-sm text-secondary">
        PUB Topic: nexus/bms/${String(id).toLowerCase()}/telemetry<br>SUB Topic: nexus/bms/${String(id).toLowerCase()}/command</div>
    </div>`,
    null
  );
}

export default function Offices() {
  // The generated markup calls these handlers by bare name; expose them on
  // window so React's inline onClick callbacks resolve at click time.
  Object.assign(window, {
    closeModal, filterTable, openCalibrationModal,
    openDetailsModal, openRegisterModal, openRelayModal, saveModalAction,
    toggleRelay, toggleView,
  });

  useEffect(() => {
    const cleanups = [];
    const listen = (el, type, fn) => {
      if (!el) return;
      el.addEventListener(type, fn);
      cleanups.push(() => el.removeEventListener(type, fn));
    };

    ['officeSearch', 'filterOccupancy', 'filterLighting', 'filterFloor'].forEach((id) => {
      listen(document.getElementById(id), id === 'officeSearch' ? 'input' : 'change', filterTable);
    });

    // Hydrate the visible-count and any live rows from MongoDB via Express.
    api.get('/offices')
      .then((offices) => {
        const counter = document.getElementById('visibleCount');
        if (counter && Array.isArray(offices) && offices.length) counter.textContent = offices.length;
      })
      .catch(() => {
        const counter = document.getElementById('visibleCount');
        if (counter) counter.textContent = fallbackOffices.length;
      });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return <OfficesMarkup />;
}
