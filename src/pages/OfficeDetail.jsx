import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/client';
import { fallbackOffices } from '../data/fallback';
import OfficeDetailMarkup from './OfficeDetail.markup';

export default function OfficeDetail() {
  const { id = '101' } = useParams();

  useEffect(() => {
    const cleanups = [];
    const listen = (el, type, fn) => {
      if (!el) return;
      el.addEventListener(type, fn);
      cleanups.push(() => el.removeEventListener(type, fn));
    };

    let isRelayOn = true;
    let isAutoMode = true;
    const toggleRelayBtn = document.getElementById('toggleRelayBtn');
    const relayStatusText = document.getElementById('relayStatusText');
    const relayStatusChip = document.getElementById('relayStatusChip');
    const relayLoadStateText = document.getElementById('relayLoadStateText');
    const relayCoilBadge = document.getElementById('relayCoilBadge');
    const dimmerSlider = document.getElementById('dimmerSlider');
    const dimmerValueLabel = document.getElementById('dimmerValueLabel');
    const modeAutoBtn = document.getElementById('modeAutoBtn');
    const modeManualBtn = document.getElementById('modeManualBtn');
    const sceneBtns = document.querySelectorAll('.scene-btn');
    const liveTempDisplay = document.getElementById('liveTempDisplay');

    function updateRelayVisuals() {
      if (!toggleRelayBtn) return;
      toggleRelayBtn.textContent = isRelayOn ? 'TURN OFF' : 'TURN ON';
      toggleRelayBtn.className = isRelayOn
        ? 'px-space-md py-2 rounded bg-primary text-on-primary hover:bg-inverse-surface font-label-md text-label-md transition-all active:scale-95 shadow-sm'
        : 'px-space-md py-2 rounded bg-surface-container-high text-on-surface hover:bg-surface-container font-label-md text-label-md transition-all active:scale-95 shadow-sm';
      if (relayStatusText) relayStatusText.textContent = isRelayOn ? 'ENGAGED (ON)' : 'DISENGAGED (OFF)';
      if (relayLoadStateText) relayLoadStateText.textContent = isRelayOn ? 'LIGHTS ON' : 'LIGHTS OFF';
      if (relayCoilBadge) {
        relayCoilBadge.textContent = isRelayOn ? 'COIL: ENERGIZED' : 'COIL: DE-ENERGIZED';
        relayCoilBadge.className = isRelayOn
          ? 'px-space-xs py-0.5 rounded bg-surface-container text-on-surface font-code-sm text-code-sm font-semibold'
          : 'px-space-xs py-0.5 rounded bg-surface-container-high text-secondary font-code-sm text-code-sm font-semibold';
      }
      relayStatusChip?.classList.toggle('opacity-50', !isRelayOn);
    }

    listen(toggleRelayBtn, 'click', async () => {
      isRelayOn = !isRelayOn;
      updateRelayVisuals();
      try { await api.toggleRelay(id, { on: isRelayOn }); } catch { /* demo mode */ }
    });

    listen(dimmerSlider, 'input', async (event) => {
      const value = event.target.value;
      if (dimmerValueLabel) dimmerValueLabel.textContent = `${value}%`;
      if (value === '0' && isRelayOn) {
        isRelayOn = false;
        updateRelayVisuals();
      } else if (Number(value) > 0 && !isRelayOn) {
        isRelayOn = true;
        updateRelayVisuals();
      }
      try { await api.updateOffice(id, { dimmer: Number(value) }); } catch { /* demo mode */ }
    });

    const setMode = (auto) => {
      isAutoMode = auto;
      modeAutoBtn.className = auto
        ? 'flex-1 py-1.5 rounded text-label-md font-label-md bg-surface-container-lowest text-on-surface shadow-sm font-bold transition-all'
        : 'flex-1 py-1.5 rounded text-label-md font-label-md text-secondary hover:text-on-surface transition-all';
      modeManualBtn.className = auto
        ? 'flex-1 py-1.5 rounded text-label-md font-label-md text-secondary hover:text-on-surface transition-all'
        : 'flex-1 py-1.5 rounded text-label-md font-label-md bg-surface-container-lowest text-on-surface shadow-sm font-bold transition-all';
    };
    listen(modeAutoBtn, 'click', async () => {
      setMode(true);
      try { await api.updateOffice(id, { relayMode: 'Automatic (PIR Sensor)' }); } catch { /* demo mode */ }
    });
    listen(modeManualBtn, 'click', async () => {
      setMode(false);
      try { await api.updateOffice(id, { relayMode: 'Manual Override' }); } catch { /* demo mode */ }
    });

    sceneBtns.forEach((btn) => {
      listen(btn, 'click', async () => {
        sceneBtns.forEach((b) => {
          b.className = 'scene-btn px-2 py-2 rounded bg-surface-container hover:bg-surface-container-high text-on-surface text-label-sm font-label-sm flex flex-col items-center gap-1 transition-all';
        });
        btn.className = 'scene-btn px-2 py-2 rounded bg-primary text-on-primary text-label-sm font-label-sm flex flex-col items-center gap-1 shadow-sm font-bold transition-all';
        const target = btn.getAttribute('data-dim');
        if (dimmerSlider && target) {
          dimmerSlider.value = target;
          if (dimmerValueLabel) dimmerValueLabel.textContent = `${target}%`;
        }
        if (!isRelayOn) {
          isRelayOn = true;
          updateRelayVisuals();
        }
        try { await api.updateOffice(id, { dimmer: Number(target || 80), lightOn: true }); } catch { /* demo mode */ }
      });
    });

    // Load this office's live record from the API (with design fallback).
    api.office(id)
      .then((office) => {
        isRelayOn = Boolean(office.lightOn);
        updateRelayVisuals();
        if (dimmerSlider && office.dimmer !== undefined) {
          dimmerSlider.value = office.dimmer;
          if (dimmerValueLabel) dimmerValueLabel.textContent = `${office.dimmer}%`;
        }
        if (liveTempDisplay && office.temperature) liveTempDisplay.textContent = Number(office.temperature).toFixed(1);
      })
      .catch(() => {
        const fallback = fallbackOffices.find((o) => o.officeId === String(id).replace(/^OFF-/, '')) || fallbackOffices[0];
        if (liveTempDisplay) liveTempDisplay.textContent = fallback.temperature.toFixed(1);
      });

    return () => cleanups.forEach((fn) => fn());
  }, [id]);

  return <OfficeDetailMarkup />;
}
