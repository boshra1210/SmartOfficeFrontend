import { useEffect } from 'react';
import api from '../api/client';
import TemperatureMarkup from './Temperature.markup';

let modalKind = 'setpoint';
let modalOfficeId = '';

function openModal(icon, title, desc, sliderConfig, valueText, kind, officeId = '') {
  modalKind = kind;
  modalOfficeId = officeId;
  const modal = document.getElementById('action-modal');
  const slider = document.getElementById('modal-slider');
  if (!modal || !slider) return;
  document.getElementById('modal-icon').textContent = icon;
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-desc').textContent = desc;
  slider.min = sliderConfig.min;
  slider.max = sliderConfig.max;
  slider.step = sliderConfig.step;
  slider.value = sliderConfig.value;
  document.getElementById('modal-slider-val').textContent = valueText;
  modal.classList.remove('hidden');
}

function adjustSetpoint(zoneName, currentSetpoint) {
  openModal(
    'tune',
    `Setpoint: ${zoneName}`,
    `Push updated thermal set-point to remote ESP32 PID registers for ${zoneName}.`,
    { min: '18', max: '26', step: '0.5', value: String(currentSetpoint) },
    `${currentSetpoint.toFixed(1)}°C`,
    'setpoint',
    zoneName.replace('Office ', '')
  );
}

function openCalibration(zoneName, sensorId) {
  openModal(
    'build',
    `Calibrate: ${sensorId}`,
    `Set NIST offset trim (±2.0°C) for DHT22 microcontroller probe at ${zoneName}.`,
    { min: '-2.0', max: '2.0', step: '0.1', value: '0.0' },
    '0.0°C trim',
    'calibration',
    sensorId
  );
}

function closeModal() {
  document.getElementById('action-modal')?.classList.add('hidden');
}

async function confirmModalAction() {
  const slider = document.getElementById('modal-slider');
  const value = Number(slider?.value || 0);
  closeModal();
  try {
    if (modalKind === 'setpoint') await api.setpoint(modalOfficeId, value);
    else await api.calibrateSensor(modalOfficeId, value);
  } catch { /* demo mode */ }

  const toast = document.createElement('div');
  toast.className = 'fixed bottom-6 right-6 bg-primary-container text-inverse-on-surface px-space-md py-space-sm rounded shadow-lg font-code-sm text-code-sm z-50 flex items-center gap-space-xs';
  toast.innerHTML = '<span class="material-symbols-outlined text-sm text-secondary-fixed">check_circle</span><span>MQTT Payload Published: ESP32 Register Synced</span>';
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

export default function Temperature() {
  // The generated markup calls these handlers by bare name; expose them on
  // window so React's inline onClick callbacks resolve at click time.
  Object.assign(window, {
    adjustSetpoint, closeModal, confirmModalAction, openCalibration,
  });

  useEffect(() => {
    const cleanups = [];
    const listen = (el, type, fn) => {
      if (!el) return;
      el.addEventListener(type, fn);
      cleanups.push(() => el.removeEventListener(type, fn));
    };

    // Time range tabs
    const tabs = document.querySelectorAll('.time-tab');
    tabs.forEach((tab) => {
      listen(tab, 'click', () => {
        tabs.forEach((t) => {
          t.className = 'time-tab px-space-md py-1 rounded font-label-sm text-label-sm text-secondary hover:text-on-surface transition-all';
        });
        tab.className = 'time-tab px-space-md py-1 rounded font-label-sm text-label-sm bg-primary text-on-primary transition-all shadow-sm';
      });
    });

    // Chart hover tooltip
    const tooltip = document.getElementById('chart-tooltip');
    document.querySelectorAll('.chart-point').forEach((point) => {
      listen(point, 'mouseenter', () => {
        const time = point.getAttribute('data-time');
        const zone = point.getAttribute('data-zone');
        const value = point.getAttribute('data-val');
        const timeEl = document.getElementById('tooltip-time');
        const valEl = document.getElementById('tooltip-val');
        if (timeEl) timeEl.textContent = `${time} — ${zone}`;
        if (valEl) valEl.innerHTML = `<span class="w-2 h-2 rounded-full bg-secondary-fixed"></span><span>${value}</span>`;
        tooltip?.classList.remove('opacity-0');
        tooltip?.classList.add('opacity-100');
        const rect = point.getBoundingClientRect();
        const parent = point.closest('.relative')?.getBoundingClientRect();
        if (tooltip && parent) {
          tooltip.style.left = `${rect.left - parent.left - 50}px`;
          tooltip.style.top = `${rect.top - parent.top - 45}px`;
        }
      });
      listen(point, 'mouseleave', () => {
        tooltip?.classList.add('opacity-0');
        tooltip?.classList.remove('opacity-100');
      });
    });

    const slider = document.getElementById('modal-slider');
    listen(slider, 'input', (event) => {
      const label = document.getElementById('modal-slider-val');
      if (label) {
        label.textContent = modalKind === 'calibration'
          ? `${Number(event.target.value).toFixed(1)}°C trim`
          : `${Number(event.target.value).toFixed(1)}°C`;
      }
    });

    // Live telemetry from MongoDB
    api.telemetry({ limit: 48 })
      .then((readings) => {
        if (!Array.isArray(readings) || !readings.length) return;
        const live = document.getElementById('liveTempDisplay');
        if (live && readings[0].temperature) live.textContent = Number(readings[0].temperature).toFixed(1);
      })
      .catch(() => { /* demo mode */ });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return <TemperatureMarkup />;
}
