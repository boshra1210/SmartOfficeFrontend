// Auto-generated from Stitch design: temperature_monitoring. Markup only - behaviour lives in Temperature.jsx.
export default function TemperatureMarkup() {
  return (
    <>
<div className="flex flex-col w-full">
<div className="px-space-md lg:px-space-xl py-space-md flex flex-wrap items-center justify-between gap-space-md bg-surface-container-low">
<div className="flex flex-col min-w-0">
<div className="flex items-center gap-space-xs text-on-surface-variant font-code-sm text-code-sm mb-1">
<span>NODES</span>
<span>/</span>
<span className="text-on-secondary-fixed font-semibold">DHT22 TELEMETRY ARRAY</span>
<span className="px-1.5 py-0.5 rounded bg-surface-container font-code-sm text-[10px] text-secondary">QoS 1 • MQTT: sensor/esp32/dht22</span>
</div>
<h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight leading-tight">Environmental Temperature Monitoring</h1>
</div>
<div className="flex items-center flex-wrap gap-space-sm">
<div className="flex items-center bg-surface-container-lowest p-1 rounded shadow-sm">
<button className="time-tab px-space-md py-1 rounded font-label-sm text-label-sm bg-primary text-on-primary transition-all shadow-sm" id="tab-24h">Last 24 Hours</button>
<button className="time-tab px-space-md py-1 rounded font-label-sm text-label-sm text-secondary hover:text-on-surface transition-all" id="tab-7d">Last 7 Days</button>
<button className="time-tab px-space-md py-1 rounded font-label-sm text-label-sm text-secondary hover:text-on-surface transition-all" id="tab-30d">Last 30 Days</button>
</div>

</div>
</div>
<div className="p-space-md lg:p-space-xl flex flex-col gap-space-xl">
<section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-space-md">
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm relative overflow-hidden flex flex-col justify-between">
<div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-secondary-fixed/20 pointer-events-none"></div>
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Avg Building Temperature</span>
<span className="material-symbols-outlined text-secondary text-lg">device_thermostat</span>
</div>
<div className="mt-space-sm flex items-baseline gap-space-xs">
<span className="font-headline-xl text-headline-xl text-on-surface font-bold tracking-tight">22.4</span>
<span className="font-headline-sm text-headline-sm text-secondary font-medium">°C</span>
<span className="ml-auto inline-flex items-center gap-0.5 px-2 py-0.5 rounded bg-surface-container text-on-secondary-fixed font-label-sm text-label-sm">
<span className="material-symbols-outlined text-xs">trending_flat</span>
<span>Nominal</span>
</span>
</div>
<div className="mt-space-sm pt-space-xs flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
<span>Set-Point Delta: ±0.3°C</span>
<span className="text-secondary font-code-sm">Mean μ 22.38</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm relative overflow-hidden flex flex-col justify-between">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Peak Recorded Temp</span>
<span className="material-symbols-outlined text-error text-lg">thermostat_carbon</span>
</div>
<div className="mt-space-sm flex items-baseline gap-space-xs">
<span className="font-headline-xl text-headline-xl text-error font-bold tracking-tight">25.8</span>
<span className="font-headline-sm text-headline-sm text-error font-medium">°C</span>
<span className="ml-auto inline-flex items-center gap-1 px-2 py-0.5 rounded bg-error-container text-on-error-container font-label-sm text-label-sm">
<span className="w-1.5 h-1.5 rounded-full bg-error"></span>
<span>Critical</span>
</span>
</div>
<div className="mt-space-sm pt-space-xs flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
<span className="font-semibold text-on-surface">Office 106 - Design Studio</span>
<span className="text-secondary font-code-sm">13:42 UTC</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm relative overflow-hidden flex flex-col justify-between">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Minimum Temp</span>
<span className="material-symbols-outlined text-on-tertiary-container text-lg">ac_unit</span>
</div>
<div className="mt-space-sm flex items-baseline gap-space-xs">
<span className="font-headline-xl text-headline-xl text-on-tertiary-container font-bold tracking-tight">19.2</span>
<span className="font-headline-sm text-headline-sm text-on-tertiary-container font-medium">°C</span>
<span className="ml-auto inline-flex items-center gap-1 px-2 py-0.5 rounded bg-surface-container-high text-on-secondary-fixed-variant font-label-sm text-label-sm">
<span className="material-symbols-outlined text-xs">severe_cold</span>
<span>Chilled</span>
</span>
</div>
<div className="mt-space-sm pt-space-xs flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
<span className="font-semibold text-on-surface">Office 105 - Server Room</span>
<span className="text-secondary font-code-sm">04:15 UTC</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm relative overflow-hidden flex flex-col justify-between">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Sensors Reporting</span>
<span className="material-symbols-outlined text-secondary text-lg">sensors</span>
</div>
<div className="mt-space-sm flex items-baseline gap-space-xs">
<span className="font-headline-xl text-headline-xl text-on-surface font-bold tracking-tight">8 / 8</span>
<span className="font-body-md text-body-md text-secondary font-medium">Nodes</span>
<span className="ml-auto inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-container text-on-secondary-fixed font-label-sm text-label-sm">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed-variant"></span>
<span>100% Online</span>
</span>
</div>
<div className="mt-space-sm pt-space-xs flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
<span>ESP32 DHT22 (6) • SHT31 (2)</span>
<span className="text-secondary font-code-sm">0 drops</span>
</div>
</div>
</section>
<section className="bg-surface-container-lowest p-space-md lg:p-space-lg rounded shadow-sm flex flex-col gap-space-md">
<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-sm">
<div>
<div className="flex items-center gap-space-xs">
<h2 className="font-headline-md text-headline-md text-on-surface">24-Hour Thermal Trajectory & Microclimates</h2>
<span className="px-2 py-0.5 rounded bg-surface-container-high text-on-primary-fixed font-code-sm text-[11px]">BMS-ESP32-TELEMETRY</span>
</div>
<p className="font-body-sm text-body-sm text-secondary mt-0.5">Real-time multi-zone calibrated readings with green ASHRAE comfort band overlay (20°C – 24°C)</p>
</div>
<div className="flex flex-wrap items-center gap-space-md bg-surface-container-low px-space-md py-space-xs rounded">
<div className="flex items-center gap-1.5">
<span className="w-3 h-0.5 bg-primary-container inline-block"></span>
<span className="font-label-sm text-label-sm text-on-surface">Boardroom (101)</span>
</div>
<div className="flex items-center gap-1.5">
<span className="w-3 h-0.5 bg-secondary inline-block"></span>
<span className="font-label-sm text-label-sm text-on-surface">Engineering (102)</span>
</div>
<div className="flex items-center gap-1.5">
<span className="w-3 h-0.5 bg-on-tertiary-container inline-block"></span>
<span className="font-label-sm text-label-sm text-on-surface">Server Room (105)</span>
</div>
<div className="flex items-center gap-1.5">
<span className="w-3 h-0.5 bg-error inline-block"></span>
<span className="font-label-sm text-label-sm text-on-surface">Design Studio (106)</span>
</div>
<div className="flex items-center gap-1.5 pl-2 border-l border-surface-container-highest">
<span className="w-3 h-2 rounded bg-surface-container-highest/60 inline-block"></span>
<span className="font-label-sm text-label-sm text-on-surface-variant font-medium">Comfort Zone</span>
</div>
</div>
</div>
<div className="flex items-center flex-wrap gap-space-sm text-label-sm font-label-sm">
<span className="text-secondary font-medium">Threshold Guide:</span>
<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-surface-container text-on-secondary-fixed">
<span className="w-2 h-2 rounded-full bg-secondary-fixed-variant"></span>
          Normal (18.0°C – 23.5°C)
        </span>
<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container">
<span className="w-2 h-2 rounded-full bg-secondary"></span>
          Warning (23.6°C – 25.4°C)
        </span>
<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-error-container text-on-error-container">
<span className="w-2 h-2 rounded-full bg-error"></span>
          Critical (&gt;25.5°C or &lt;17.0°C)
        </span>
</div>
<div className="relative w-full bg-surface-container-lowest rounded p-space-sm select-none overflow-x-auto">
<div className="min-w-[720px] relative">
<div className="absolute pointer-events-none opacity-0 transition-opacity duration-150 bg-primary-container text-inverse-on-surface px-space-sm py-1.5 rounded shadow-lg font-code-sm text-xs z-30 flex flex-col gap-0.5" id="chart-tooltip">
<span className="text-secondary-fixed-dim font-bold" id="tooltip-time">14:00 UTC</span>
<div className="text-surface-bright flex items-center gap-1" id="tooltip-val">
<span className="w-2 h-2 rounded-full bg-secondary-fixed"></span>
<span>22.6°C</span>
</div>
</div>
<svg className="w-full h-72 overflow-visible" preserveAspectRatio="none" viewBox="0 0 1000 320">
<defs>
<linearGradient id="comfortBandGrad" x1="0" x2="0" y1="0" y2="1">
<stop offset="0%" stopColor="#eff4ff" stopOpacity="0.9" />
<stop offset="100%" stopColor="#eff4ff" stopOpacity="0.3" />
</linearGradient>
<linearGradient id="designStudioSpike" x1="0" x2="0" y1="0" y2="1">
<stop offset="0%" stopColor="#ba1a1a" stopOpacity="0.18" />
<stop offset="100%" stopColor="#ba1a1a" stopOpacity="0" />
</linearGradient>
<linearGradient id="serverRoomFill" x1="0" x2="0" y1="0" y2="1">
<stop offset="0%" stopColor="#188ace" stopOpacity="0.12" />
<stop offset="100%" stopColor="#188ace" stopOpacity="0" />
</linearGradient>
</defs>
<g className="grid-lines text-outline-variant" opacity="0.3">
<line stroke="currentColor" strokeDasharray="3,3" x1="60" x2="980" y1="20" y2="20" />
<line stroke="currentColor" strokeDasharray="3,3" x1="60" x2="980" y1="65" y2="65" />
<line stroke="currentColor" strokeDasharray="3,3" x1="60" x2="980" y1="110" y2="110" />
<line stroke="currentColor" strokeDasharray="3,3" x1="60" x2="980" y1="155" y2="155" />
<line stroke="currentColor" strokeDasharray="3,3" x1="60" x2="980" y1="200" y2="200" />
<line stroke="currentColor" strokeDasharray="3,3" x1="60" x2="980" y1="245" y2="245" />
<line stroke="currentColor" x1="60" x2="980" y1="290" y2="290" />
</g>
<rect fill="url(#comfortBandGrad)" height="90" rx="2" width="920" x="60" y="110" />
<text className="font-code-sm text-[11px]" fill="#4a607c" fontWeight="600" x="70" y="125">COMFORT BAND (20°C - 24°C)</text>
<g className="text-secondary font-code-sm text-[11px]" fill="#4a607c">
<text x="25" y="24">28°C</text>
<text x="25" y="69">26°C</text>
<text x="25" y="114">24°C</text>
<text x="25" y="159">22°C</text>
<text x="25" y="204">20°C</text>
<text x="25" y="249">18°C</text>
<text x="25" y="294">16°C</text>
</g>
<g className="text-secondary font-code-sm text-[11px]" fill="#4a607c">
<text x="60" y="312">00:00</text>
<text x="175" y="312">04:00</text>
<text x="290" y="312">08:00</text>
<text x="405" y="312">10:00</text>
<text x="520" y="312">12:00</text>
<text x="635" y="312">14:00</text>
<text x="750" y="312">16:00</text>
<text x="865" y="312">18:00</text>
<text x="960" y="312">20:00</text>
</g>
<path d="M 60,215 Q 175,220 290,218 T 520,216 T 750,212 T 980,214" fill="none" stroke="#188ace" strokeLinecap="round" strokeWidth="2.2" />
<path d="M 60,215 Q 175,220 290,218 T 520,216 T 750,212 T 980,214 L 980,290 L 60,290 Z" fill="url(#serverRoomFill)" />
<path d="M 60,172 C 175,180 290,170 405,150 C 520,135 635,142 750,146 C 865,152 930,160 980,165" fill="none" stroke="#131a33" strokeLinecap="round" strokeWidth="2.5" />
<path d="M 60,185 C 175,190 290,178 405,140 C 520,120 635,115 750,125 C 865,138 930,148 980,154" fill="none" stroke="#4a607c" strokeDasharray="5,2" strokeLinecap="round" strokeWidth="2" />
<path d="M 60,165 C 175,168 290,152 405,120 C 520,85 635,70 700,75 C 750,92 865,130 980,145" fill="none" stroke="#ba1a1a" strokeLinecap="round" strokeWidth="3" />
<path d="M 60,165 C 175,168 290,152 405,120 C 520,85 635,70 700,75 C 750,92 865,130 980,145 L 980,290 L 60,290 Z" fill="url(#designStudioSpike)" />
<g className="chart-point cursor-pointer" data-time="13:42 UTC" data-val="25.8°C (Peak Threshold Breached)" data-zone="Design Studio (Office 106)" transform="translate(635, 70)">
<circle fill="#ffdad6" r="7" />
<circle fill="#ba1a1a" r="4.5" />
<circle className="animate-ping" fill="none" opacity="0.6" r="9" stroke="#ba1a1a" strokeWidth="1.5" />
</g>
<g className="chart-point cursor-pointer" data-time="12:00 UTC" data-val="22.8°C (Nominal)" data-zone="Executive Boardroom (101)" transform="translate(520, 135)">
<circle fill="#bec5e5" r="6" />
<circle fill="#131a33" r="3.5" />
</g>
<g className="chart-point cursor-pointer" data-time="04:15 UTC" data-val="19.2°C (Minimum Base)" data-zone="Server Room (105)" transform="translate(175, 220)">
<circle fill="#cce5ff" r="6" />
<circle fill="#188ace" r="3.5" />
</g>
<g className="chart-point cursor-pointer" data-time="10:00 UTC" data-val="22.5°C" data-zone="Engineering Lab (102)" transform="translate(405, 140)">
<circle fill="#cbd5e1" r="5" />
<circle fill="#4a607c" r="3" />
</g>
</svg>
</div>
</div>
<div className="flex flex-wrap items-center justify-between text-body-sm text-secondary pt-space-xs">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-sm text-error">info</span>
<span>Critical incident: Room 106 experienced direct solar gain surge between 12:30 and 14:15 UTC. Automated blinds triggered.</span>
</div>
<div className="flex items-center gap-space-sm font-code-sm text-xs">
<span>ESP32 FIRMWARE: <strong>v2.4.1-bms</strong></span>
<span>CALIBRATION: <strong>NIST ±0.2°C</strong></span>
</div>
</div>
</section>
<section className="flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<div>
<h2 className="font-headline-md text-headline-md text-on-surface">Zone Microclimate Gauges</h2>
<p className="font-body-sm text-body-sm text-secondary">Individual ESP32 environmental nodes reporting thermal index, humidity, and relay status</p>
</div>
<div className="hidden sm:flex items-center gap-space-xs text-label-sm font-label-sm text-secondary">
<span className="material-symbols-outlined text-sm">tune</span>
<span>All 6 Active Zones Calibrated</span>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md">
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
<div>
<div className="flex items-start justify-between">
<div>
<span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Zone 101</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface">Executive Boardroom</h3>
</div>
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-container text-on-secondary-fixed font-label-sm text-label-sm">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed-variant"></span>
<span>Normal</span>
</span>
</div>
<div className="my-space-md flex items-center justify-between gap-space-md">
<div className="relative w-28 h-28 flex-shrink-0 flex items-center justify-center">
<svg className="w-28 h-28 transform -rotate-90" viewBox="0 0 100 100">
<circle cx="50" cy="50" fill="none" r="40" stroke="#eff4ff" strokeWidth="8" />
<circle cx="50" cy="50" fill="none" r="40" stroke="#4a607c" strokeDasharray="251.2" strokeDashoffset="140" strokeLinecap="round" strokeWidth="8" />
</svg>
<div className="absolute inset-0 flex flex-col items-center justify-center text-center">
<span className="font-headline-md text-headline-md text-on-surface font-bold leading-none">21.8</span>
<span className="font-label-sm text-label-sm text-secondary">°C</span>
</div>
</div>
<div className="flex flex-col gap-space-xs flex-grow">
<div className="flex items-center justify-between bg-surface-container-low px-space-sm py-1 rounded">
<span className="text-secondary font-label-sm text-label-sm flex items-center gap-1">
<span className="material-symbols-outlined text-sm">humidity_mid</span> Humidity
                  </span>
<span className="font-code-sm text-code-sm font-semibold text-on-surface">48% RH</span>
</div>
<div className="flex items-center justify-between bg-surface-container-low px-space-sm py-1 rounded font-label-sm text-label-sm">
<span className="text-secondary">Today Min/Max</span>
<span className="text-on-surface font-medium">20.4°C • 22.6°C</span>
</div>
<div className="flex items-center justify-between bg-surface-container-low px-space-sm py-1 rounded font-label-sm text-label-sm">
<span className="text-secondary">HVAC Mode</span>
<span className="text-on-secondary-fixed font-semibold">Auto-Eco (22.0)</span>
</div>
</div>
</div>
</div>
<div className="pt-space-sm border-t border-surface-container-low flex flex-col gap-space-sm">
<div className="flex items-center justify-between font-code-sm text-[11px] text-secondary">
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-xs">memory</span> ESP32 • GPIO 4
              </span>
<span className="text-on-secondary-fixed">MQTT 4s ago</span>
</div>
<div className="flex items-center gap-space-xs">
<button className="flex-1 py-1.5 px-space-sm rounded bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-sm text-label-sm flex items-center justify-center gap-1" onClick={() => adjustSetpoint('Office 101', 22.0)}>
<span className="material-symbols-outlined text-sm">tune</span> Setpoint
              </button>
<button className="py-1.5 px-space-sm rounded bg-surface-container-low text-secondary hover:text-on-surface transition-colors font-label-sm text-label-sm" onClick={() => openCalibration('Office 101', 'DHT22-0x4A')}>
                Calibrate
              </button>
</div>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
<div>
<div className="flex items-start justify-between">
<div>
<span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Zone 102</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface">Engineering Lab</h3>
</div>
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-container text-on-secondary-fixed font-label-sm text-label-sm">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed-variant"></span>
<span>Normal</span>
</span>
</div>
<div className="my-space-md flex items-center justify-between gap-space-md">
<div className="relative w-28 h-28 flex-shrink-0 flex items-center justify-center">
<svg className="w-28 h-28 transform -rotate-90" viewBox="0 0 100 100">
<circle cx="50" cy="50" fill="none" r="40" stroke="#eff4ff" strokeWidth="8" />
<circle cx="50" cy="50" fill="none" r="40" stroke="#4a607c" strokeDasharray="251.2" strokeDashoffset="118" strokeLinecap="round" strokeWidth="8" />
</svg>
<div className="absolute inset-0 flex flex-col items-center justify-center text-center">
<span className="font-headline-md text-headline-md text-on-surface font-bold leading-none">23.2</span>
<span className="font-label-sm text-label-sm text-secondary">°C</span>
</div>
</div>
<div className="flex flex-col gap-space-xs flex-grow">
<div className="flex items-center justify-between bg-surface-container-low px-space-sm py-1 rounded">
<span className="text-secondary font-label-sm text-label-sm flex items-center gap-1">
<span className="material-symbols-outlined text-sm">humidity_mid</span> Humidity
                  </span>
<span className="font-code-sm text-code-sm font-semibold text-on-surface">51% RH</span>
</div>
<div className="flex items-center justify-between bg-surface-container-low px-space-sm py-1 rounded font-label-sm text-label-sm">
<span className="text-secondary">Today Min/Max</span>
<span className="text-on-surface font-medium">20.8°C • 23.9°C</span>
</div>
<div className="flex items-center justify-between bg-surface-container-low px-space-sm py-1 rounded font-label-sm text-label-sm">
<span className="text-secondary">HVAC Mode</span>
<span className="text-on-secondary-fixed font-semibold">Cooling Low (22.5)</span>
</div>
</div>
</div>
</div>
<div className="pt-space-sm border-t border-surface-container-low flex flex-col gap-space-sm">
<div className="flex items-center justify-between font-code-sm text-[11px] text-secondary">
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-xs">memory</span> ESP32 • GPIO 15
              </span>
<span className="text-on-secondary-fixed">MQTT 2s ago</span>
</div>
<div className="flex items-center gap-space-xs">
<button className="flex-1 py-1.5 px-space-sm rounded bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-sm text-label-sm flex items-center justify-center gap-1" onClick={() => adjustSetpoint('Office 102', 22.5)}>
<span className="material-symbols-outlined text-sm">tune</span> Setpoint
              </button>
<button className="py-1.5 px-space-sm rounded bg-surface-container-low text-secondary hover:text-on-surface transition-colors font-label-sm text-label-sm" onClick={() => openCalibration('Office 102', 'DHT22-0x4B')}>
                Calibrate
              </button>
</div>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
<div>
<div className="flex items-start justify-between">
<div>
<span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Zone 103</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface">Open Workspace East</h3>
</div>
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
<span>Warning</span>
</span>
</div>
<div className="my-space-md flex items-center justify-between gap-space-md">
<div className="relative w-28 h-28 flex-shrink-0 flex items-center justify-center">
<svg className="w-28 h-28 transform -rotate-90" viewBox="0 0 100 100">
<circle cx="50" cy="50" fill="none" r="40" stroke="#eff4ff" strokeWidth="8" />
<circle cx="50" cy="50" fill="none" r="40" stroke="#4a607c" strokeDasharray="251.2" strokeDashoffset="92" strokeLinecap="round" strokeWidth="8" />
</svg>
<div className="absolute inset-0 flex flex-col items-center justify-center text-center">
<span className="font-headline-md text-headline-md text-on-surface font-bold leading-none">24.1</span>
<span className="font-label-sm text-label-sm text-secondary">°C</span>
</div>
</div>
<div className="flex flex-col gap-space-xs flex-grow">
<div className="flex items-center justify-between bg-surface-container-low px-space-sm py-1 rounded">
<span className="text-secondary font-label-sm text-label-sm flex items-center gap-1">
<span className="material-symbols-outlined text-sm">humidity_mid</span> Humidity
                  </span>
<span className="font-code-sm text-code-sm font-semibold text-on-surface">58% RH</span>
</div>
<div className="flex items-center justify-between bg-surface-container-low px-space-sm py-1 rounded font-label-sm text-label-sm">
<span className="text-secondary">Today Min/Max</span>
<span className="text-on-surface font-medium">21.2°C • 24.4°C</span>
</div>
<div className="flex items-center justify-between bg-surface-container-low px-space-sm py-1 rounded font-label-sm text-label-sm">
<span className="text-secondary">HVAC Mode</span>
<span className="text-secondary font-semibold">Vent Boost 75%</span>
</div>
</div>
</div>
</div>
<div className="pt-space-sm border-t border-surface-container-low flex flex-col gap-space-sm">
<div className="flex items-center justify-between font-code-sm text-[11px] text-secondary">
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-xs">memory</span> ESP32 • GPIO 16
              </span>
<span className="text-on-secondary-fixed">MQTT 1s ago</span>
</div>
<div className="flex items-center gap-space-xs">
<button className="flex-1 py-1.5 px-space-sm rounded bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-sm text-label-sm flex items-center justify-center gap-1" onClick={() => adjustSetpoint('Office 103', 22.0)}>
<span className="material-symbols-outlined text-sm">tune</span> Setpoint
              </button>
<button className="py-1.5 px-space-sm rounded bg-surface-container-low text-secondary hover:text-on-surface transition-colors font-label-sm text-label-sm" onClick={() => openCalibration('Office 103', 'DHT22-0x4C')}>
                Calibrate
              </button>
</div>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
<div>
<div className="flex items-start justify-between">
<div>
<span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Zone 104</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface">Finance & Operations</h3>
</div>
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-container text-on-secondary-fixed font-label-sm text-label-sm">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed-variant"></span>
<span>Normal</span>
</span>
</div>
<div className="my-space-md flex items-center justify-between gap-space-md">
<div className="relative w-28 h-28 flex-shrink-0 flex items-center justify-center">
<svg className="w-28 h-28 transform -rotate-90" viewBox="0 0 100 100">
<circle cx="50" cy="50" fill="none" r="40" stroke="#eff4ff" strokeWidth="8" />
<circle cx="50" cy="50" fill="none" r="40" stroke="#4a607c" strokeDasharray="251.2" strokeDashoffset="135" strokeLinecap="round" strokeWidth="8" />
</svg>
<div className="absolute inset-0 flex flex-col items-center justify-center text-center">
<span className="font-headline-md text-headline-md text-on-surface font-bold leading-none">22.0</span>
<span className="font-label-sm text-label-sm text-secondary">°C</span>
</div>
</div>
<div className="flex flex-col gap-space-xs flex-grow">
<div className="flex items-center justify-between bg-surface-container-low px-space-sm py-1 rounded">
<span className="text-secondary font-label-sm text-label-sm flex items-center gap-1">
<span className="material-symbols-outlined text-sm">humidity_mid</span> Humidity
                  </span>
<span className="font-code-sm text-code-sm font-semibold text-on-surface">45% RH</span>
</div>
<div className="flex items-center justify-between bg-surface-container-low px-space-sm py-1 rounded font-label-sm text-label-sm">
<span className="text-secondary">Today Min/Max</span>
<span className="text-on-surface font-medium">21.0°C • 22.7°C</span>
</div>
<div className="flex items-center justify-between bg-surface-container-low px-space-sm py-1 rounded font-label-sm text-label-sm">
<span className="text-secondary">HVAC Mode</span>
<span className="text-on-secondary-fixed font-semibold">Standard Auto</span>
</div>
</div>
</div>
</div>
<div className="pt-space-sm border-t border-surface-container-low flex flex-col gap-space-sm">
<div className="flex items-center justify-between font-code-sm text-[11px] text-secondary">
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-xs">memory</span> ESP32 • GPIO 17
              </span>
<span className="text-on-secondary-fixed">MQTT 5s ago</span>
</div>
<div className="flex items-center gap-space-xs">
<button className="flex-1 py-1.5 px-space-sm rounded bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-sm text-label-sm flex items-center justify-center gap-1" onClick={() => adjustSetpoint('Office 104', 22.0)}>
<span className="material-symbols-outlined text-sm">tune</span> Setpoint
              </button>
<button className="py-1.5 px-space-sm rounded bg-surface-container-low text-secondary hover:text-on-surface transition-colors font-label-sm text-label-sm" onClick={() => openCalibration('Office 104', 'DHT22-0x4D')}>
                Calibrate
              </button>
</div>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
<div>
<div className="flex items-start justify-between">
<div>
<span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Zone 105</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface">Data & Server Room</h3>
</div>
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-container-high text-on-tertiary-container font-label-sm text-label-sm">
<span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-container"></span>
<span>Active Chill</span>
</span>
</div>
<div className="my-space-md flex items-center justify-between gap-space-md">
<div className="relative w-28 h-28 flex-shrink-0 flex items-center justify-center">
<svg className="w-28 h-28 transform -rotate-90" viewBox="0 0 100 100">
<circle cx="50" cy="50" fill="none" r="40" stroke="#eff4ff" strokeWidth="8" />
<circle cx="50" cy="50" fill="none" r="40" stroke="#188ace" strokeDasharray="251.2" strokeDashoffset="180" strokeLinecap="round" strokeWidth="8" />
</svg>
<div className="absolute inset-0 flex flex-col items-center justify-center text-center">
<span className="font-headline-md text-headline-md text-on-tertiary-container font-bold leading-none">19.4</span>
<span className="font-label-sm text-label-sm text-secondary">°C</span>
</div>
</div>
<div className="flex flex-col gap-space-xs flex-grow">
<div className="flex items-center justify-between bg-surface-container-low px-space-sm py-1 rounded">
<span className="text-secondary font-label-sm text-label-sm flex items-center gap-1">
<span className="material-symbols-outlined text-sm">humidity_mid</span> Humidity
                  </span>
<span className="font-code-sm text-code-sm font-semibold text-on-surface">39% RH</span>
</div>
<div className="flex items-center justify-between bg-surface-container-low px-space-sm py-1 rounded font-label-sm text-label-sm">
<span className="text-secondary">Today Min/Max</span>
<span className="text-on-surface font-medium">19.2°C • 20.3°C</span>
</div>
<div className="flex items-center justify-between bg-surface-container-low px-space-sm py-1 rounded font-label-sm text-label-sm">
<span className="text-secondary">HVAC Mode</span>
<span className="text-on-tertiary-container font-semibold">Dual CRAC 19.0</span>
</div>
</div>
</div>
</div>
<div className="pt-space-sm border-t border-surface-container-low flex flex-col gap-space-sm">
<div className="flex items-center justify-between font-code-sm text-[11px] text-secondary">
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-xs">memory</span> ESP32 • SHT31 (I2C 0x44)
              </span>
<span className="text-on-secondary-fixed">MQTT 1s ago</span>
</div>
<div className="flex items-center gap-space-xs">
<button className="flex-1 py-1.5 px-space-sm rounded bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-sm text-label-sm flex items-center justify-center gap-1" onClick={() => adjustSetpoint('Office 105', 19.0)}>
<span className="material-symbols-outlined text-sm">tune</span> Setpoint
              </button>
<button className="py-1.5 px-space-sm rounded bg-surface-container-low text-secondary hover:text-on-surface transition-colors font-label-sm text-label-sm" onClick={() => openCalibration('Office 105', 'SHT31-0x44')}>
                Calibrate
              </button>
</div>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
<div>
<div className="flex items-start justify-between">
<div>
<span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Zone 106</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface">Design & Prototyping Studio</h3>
</div>
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-error-container text-on-error-container font-label-sm text-label-sm">
<span className="w-1.5 h-1.5 rounded-full bg-error animate-pulse"></span>
<span>Critical</span>
</span>
</div>
<div className="my-space-md flex items-center justify-between gap-space-md">
<div className="relative w-28 h-28 flex-shrink-0 flex items-center justify-center">
<svg className="w-28 h-28 transform -rotate-90" viewBox="0 0 100 100">
<circle cx="50" cy="50" fill="none" r="40" stroke="#ffdad6" strokeWidth="8" />
<circle cx="50" cy="50" fill="none" r="40" stroke="#ba1a1a" strokeDasharray="251.2" strokeDashoffset="52" strokeLinecap="round" strokeWidth="8" />
</svg>
<div className="absolute inset-0 flex flex-col items-center justify-center text-center">
<span className="font-headline-md text-headline-md text-error font-bold leading-none">25.8</span>
<span className="font-label-sm text-label-sm text-error">°C</span>
</div>
</div>
<div className="flex flex-col gap-space-xs flex-grow">
<div className="flex items-center justify-between bg-error-container/40 px-space-sm py-1 rounded">
<span className="text-error font-label-sm text-label-sm flex items-center gap-1">
<span className="material-symbols-outlined text-sm">humidity_high</span> Humidity
                  </span>
<span className="font-code-sm text-code-sm font-semibold text-error">64% RH</span>
</div>
<div className="flex items-center justify-between bg-surface-container-low px-space-sm py-1 rounded font-label-sm text-label-sm">
<span className="text-secondary">Today Min/Max</span>
<span className="text-on-surface font-medium">21.8°C • 25.8°C</span>
</div>
<div className="flex items-center justify-between bg-surface-container-low px-space-sm py-1 rounded font-label-sm text-label-sm">
<span className="text-secondary">HVAC Mode</span>
<span className="text-error font-semibold">Overload Flush</span>
</div>
</div>
</div>
</div>
<div className="pt-space-sm border-t border-surface-container-low flex flex-col gap-space-sm">
<div className="flex items-center justify-between font-code-sm text-[11px] text-secondary">
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-xs">memory</span> ESP32 • GPIO 18
              </span>
<span className="text-error font-semibold">MQTT 3s ago</span>
</div>
<div className="flex items-center gap-space-xs">
<button className="flex-1 py-1.5 px-space-sm rounded bg-primary text-on-primary hover:bg-on-surface transition-colors font-label-sm text-label-sm flex items-center justify-center gap-1 shadow-sm" onClick={() => adjustSetpoint('Office 106', 21.0)}>
<span className="material-symbols-outlined text-sm">ac_unit</span> Force Override
              </button>
<button className="py-1.5 px-space-sm rounded bg-surface-container-low text-secondary hover:text-on-surface transition-colors font-label-sm text-label-sm" onClick={() => openCalibration('Office 106', 'DHT22-0x4E')}>
                Calibrate
              </button>
</div>
</div>
</div>
</div>
</section>
<div className="fixed inset-0 z-50 flex items-center justify-center bg-primary-container/40 backdrop-blur-sm hidden" id="action-modal">
<div className="bg-surface-container-lowest p-space-lg rounded shadow-xl max-w-md w-full mx-space-md flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-secondary" id="modal-icon">tune</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface" id="modal-title">Configure HVAC Setpoint</h3>
</div>
<button className="text-secondary hover:text-on-surface" onClick={() => closeModal()}>
<span className="material-symbols-outlined">close</span>
</button>
</div>
<p className="font-body-sm text-body-sm text-secondary" id="modal-desc">
          Adjust automated climate threshold logic. ESP32 relay PID controller will modulate VAV damper based on this parameter.
        </p>
<div className="flex flex-col gap-space-xs" id="modal-body-content">
<label className="font-label-sm text-label-sm text-on-surface font-semibold">Target Setpoint (°C)</label>
<div className="flex items-center gap-space-sm">
<input className="w-full accent-primary" id="modal-slider" max="26" min="18" step="0.5" type="range" defaultValue="22" />
<span className="font-headline-sm text-headline-sm text-on-surface font-bold min-w-[50px] text-right" id="modal-slider-val">22.0°C</span>
</div>
</div>
<div className="flex items-center justify-end gap-space-sm pt-space-sm border-t border-surface-container">
<button className="px-space-md py-1.5 rounded font-label-sm text-label-sm bg-surface-container-high text-on-surface hover:bg-surface-dim transition-colors" onClick={() => closeModal()}>Cancel</button>
<button className="px-space-md py-1.5 rounded font-label-sm text-label-sm bg-primary text-on-primary hover:bg-on-surface transition-colors shadow-sm" onClick={() => confirmModalAction()}>Save Setpoint</button>
</div>
</div>
</div>
</div>
</div>
    </>
  );
}
