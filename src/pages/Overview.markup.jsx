// Auto-generated from Stitch design: overview_dashboard. Markup only - behaviour lives in Overview.jsx.
export default function OverviewMarkup() {
  return (
    <>
<div className="flex flex-col w-full">
<div className="px-space-md sm:px-margin-desktop py-space-md flex flex-col gap-space-lg max-w-[1720px] mx-auto w-full">
<div className="bg-surface-container-lowest rounded-xl p-space-md sm:p-space-lg shadow-sm flex flex-col xl:flex-row xl:items-center justify-between gap-space-md relative overflow-hidden">
<div className="absolute -right-16 -top-16 w-64 h-64 bg-secondary-container/40 rounded-full blur-3xl pointer-events-none"></div>
<div className="flex flex-col gap-space-xs z-10">
<div className="flex flex-wrap items-center gap-space-sm">
<span className="font-code-sm text-code-sm text-secondary uppercase tracking-wider font-semibold">ZONE: BLDG-A // FL-01</span>


</div>
<h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">Enterprise Facility Overview</h1>
<p className="font-body-md text-body-md text-secondary">Real-time telemetry stream from 8 ESP32 edge microcontroller nodes across Building A campus.</p>
</div>
<div className="flex flex-wrap items-center gap-space-sm z-10">



</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-desktop">
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden group">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Registered Facilities</span>
<div className="w-8 h-8 rounded bg-surface-container-low flex items-center justify-center text-on-surface">
<span className="material-symbols-outlined text-lg">domain</span>
</div>
</div>
<div className="my-space-sm">
<div className="flex items-baseline gap-space-xs">
<span className="font-headline-xl text-headline-xl text-on-surface">8</span>
<span className="font-label-md text-label-md text-secondary">Offices</span>
</div>
<div className="flex items-center gap-space-xs mt-1">
<span className="inline-flex items-center px-1.5 py-0.5 rounded text-code-sm font-code-sm bg-surface-container-highest text-on-primary-fixed">6 Active</span>
<span className="inline-flex items-center px-1.5 py-0.5 rounded text-code-sm font-code-sm bg-surface-container text-secondary">2 Standby</span>
</div>
</div>
<div className="flex items-center justify-between pt-space-xs font-body-sm text-body-sm text-secondary bg-surface-container-low/50 px-2 py-1.5 rounded">
<span className="flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed-variant"></span>
            All 8 ESP32 nodes healthy
          </span>
<span className="font-code-sm text-code-sm text-on-surface font-semibold">100%</span>
</div>
</div>
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Employees Present</span>
<div className="w-8 h-8 rounded bg-surface-container-low flex items-center justify-center text-on-surface">
<span className="material-symbols-outlined text-lg">badge</span>
</div>
</div>
<div className="my-space-sm">
<div className="flex items-baseline gap-space-xs">
<span className="font-headline-xl text-headline-xl text-on-surface">14</span>
<span className="font-label-md text-label-md text-secondary">/ 22 Roster</span>
</div>
<div className="flex items-center gap-space-xs mt-1">
<span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-code-sm font-code-sm bg-surface-container-highest text-on-primary-fixed">
<span className="material-symbols-outlined text-xs">trending_up</span> 63.6% Occupancy
            </span>
<span className="font-label-sm text-label-sm text-secondary">+3 in last 60m</span>
</div>
</div>
<div className="w-full bg-surface-container h-2 rounded-full overflow-hidden flex">
<div className="bg-primary-container h-full rounded-full transition-all duration-500" style={{'width':'63.6%'}}></div>
</div>
</div>
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Campus Mean Temp</span>
<div className="w-8 h-8 rounded bg-surface-container-low flex items-center justify-center text-on-surface">
<span className="material-symbols-outlined text-lg">device_thermostat</span>
</div>
</div>
<div className="my-space-sm">
<div className="flex items-baseline gap-space-xs">
<span className="font-headline-xl text-headline-xl text-on-surface">22.4</span>
<span className="font-headline-sm text-headline-sm text-secondary">°C</span>
</div>
<div className="flex items-center gap-space-xs mt-1">
<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-label-sm font-label-sm bg-surface-container-highest text-on-primary-fixed">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed-variant"></span> Target Range (21.5°–23.0°)
            </span>
</div>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm text-secondary">
<span>Min: 19.2°C (Node 05)</span>
<span className="text-error font-semibold">Max: 25.8°C</span>
</div>
</div>
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Lighting Relay Status</span>
<div className="w-8 h-8 rounded bg-surface-container-low flex items-center justify-center text-on-surface">
<span className="material-symbols-outlined text-lg">lightbulb</span>
</div>
</div>
<div className="my-space-sm">
<div className="flex items-baseline gap-space-xs">
<span className="font-headline-xl text-headline-xl text-on-surface">5</span>
<span className="font-label-md text-label-md text-secondary">/ 8 Relays Active</span>
</div>
<div className="flex items-center gap-space-xs mt-1">
<span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-code-sm font-code-sm bg-secondary-container text-on-secondary-container">
<span className="material-symbols-outlined text-xs">bolt</span> 1.42 kW Current Load
            </span>
</div>
</div>
<div className="flex items-center justify-between pt-space-xs">
<span className="font-label-sm text-label-sm text-secondary">Eco-mode saved 3.8 kWh</span>
<button className="font-label-sm text-label-sm text-on-surface font-semibold hover:underline" id="toggleAllLights" type="button">Toggle All</button>
</div>
</div>
</div>
<div className="flex flex-col gap-space-md">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
<div>
<h2 className="font-headline-md text-headline-md text-on-surface">Live Office Node Matrix</h2>
<p className="font-body-sm text-body-sm text-secondary">Real-time edge sensors: PIR Motion Detector, DHT22 Ambient Temperature, Solid State Relays (SSR)</p>
</div>
<div className="flex items-center gap-space-xs bg-surface-container-lowest p-1 rounded-lg shadow-sm">
<button className="px-space-sm py-1 rounded text-label-sm font-label-sm bg-primary-container text-inverse-on-surface">All (8)</button>
<button className="px-space-sm py-1 rounded text-label-sm font-label-sm text-secondary hover:text-on-surface">Occupied (4)</button>
<button className="px-space-sm py-1 rounded text-label-sm font-label-sm text-secondary hover:text-on-surface">Vacant (4)</button>
<button className="px-space-sm py-1 rounded text-label-sm font-label-sm text-error hover:bg-error-container">Alerts (2)</button>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-desktop">
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
<div>
<div className="flex items-start justify-between gap-space-sm mb-space-sm">
<div className="flex flex-col">
<div className="flex items-center gap-space-xs">
<span className="font-code-sm text-code-sm font-bold text-on-surface">OFFICE 101</span>
<span className="font-code-sm text-code-sm text-secondary">• ESP32-Node-01</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface">Executive Boardroom</h3>
</div>
<span className="inline-flex items-center gap-1 px-space-xs py-0.5 rounded-full text-label-sm font-label-sm bg-surface-container-highest text-on-primary-fixed">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed-variant"></span> Normal
              </span>
</div>
<div className="grid grid-cols-2 gap-space-sm my-space-md p-space-sm rounded bg-surface-container-low">
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-secondary">Ambient Temp</span>
<div className="flex items-baseline gap-1">
<span className="font-headline-md text-headline-md text-on-surface font-semibold">21.8</span>
<span className="font-body-sm text-body-sm text-secondary">°C</span>
</div>
<span className="font-code-sm text-code-sm text-secondary">Optimal setpoint</span>
</div>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-secondary">PIR Occupancy</span>
<div className="flex items-center gap-1.5 mt-0.5">
<span className="w-2 h-2 rounded-full bg-primary-container"></span>
<span className="font-label-md text-label-md text-on-surface font-semibold">Occupied (4)</span>
</div>
<span className="font-code-sm text-code-sm text-secondary truncate">Lead: Sarah Jenkins</span>
</div>
</div>
<div className="flex items-center justify-between py-space-xs">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded bg-surface-container-high flex items-center justify-center text-on-surface">
<span className="material-symbols-outlined text-lg">lightbulb</span>
</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface">Lighting Relay</span>
<span className="font-code-sm text-code-sm text-secondary">Mode: Manual Override</span>
</div>
</div>
<button aria-checked="true" className="node-toggle w-11 h-6 bg-primary-container rounded-full p-0.5 flex items-center justify-end transition-colors cursor-pointer" role="switch">
<span className="w-5 h-5 bg-surface-container-lowest rounded-full shadow-sm"></span>
</button>
</div>
</div>
<div className="flex items-center justify-between pt-space-md mt-space-sm bg-surface-container-lowest">
<span className="font-code-sm text-code-sm text-secondary flex items-center gap-1">
<span className="material-symbols-outlined text-xs">history</span> 12s ago
            </span>
<a className="inline-flex items-center gap-1 px-space-sm py-1.5 rounded bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-sm text-label-sm" data-path="office-detail" href="#">
<span>Inspect Office</span>
<span className="material-symbols-outlined text-xs">arrow_forward</span>
</a>
</div>
</div>
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
<div>
<div className="flex items-start justify-between gap-space-sm mb-space-sm">
<div className="flex flex-col">
<div className="flex items-center gap-space-xs">
<span className="font-code-sm text-code-sm font-bold text-on-surface">OFFICE 102</span>
<span className="font-code-sm text-code-sm text-secondary">• ESP32-Node-02</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface">Hardware Engineering Lab</h3>
</div>
<span className="inline-flex items-center gap-1 px-space-xs py-0.5 rounded-full text-label-sm font-label-sm bg-secondary-container text-on-secondary-container font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Warning: Heat
              </span>
</div>
<div className="grid grid-cols-2 gap-space-sm my-space-md p-space-sm rounded bg-surface-container-low">
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-secondary">Ambient Temp</span>
<div className="flex items-baseline gap-1">
<span className="font-headline-md text-headline-md text-on-surface font-semibold">24.6</span>
<span className="font-body-sm text-body-sm text-secondary">°C</span>
</div>
<span className="font-code-sm text-code-sm text-on-surface-variant font-semibold">Cooling active</span>
</div>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-secondary">PIR Occupancy</span>
<div className="flex items-center gap-1.5 mt-0.5">
<span className="w-2 h-2 rounded-full bg-primary-container"></span>
<span className="font-label-md text-label-md text-on-surface font-semibold">Occupied (1)</span>
</div>
<span className="font-code-sm text-code-sm text-secondary truncate">Alex Rivera</span>
</div>
</div>
<div className="flex items-center justify-between py-space-xs">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded bg-surface-container-high flex items-center justify-center text-on-surface">
<span className="material-symbols-outlined text-lg">lightbulb</span>
</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface">Lighting Relay</span>
<span className="font-code-sm text-code-sm text-secondary">Mode: Auto Sensor</span>
</div>
</div>
<button aria-checked="true" className="node-toggle w-11 h-6 bg-primary-container rounded-full p-0.5 flex items-center justify-end transition-colors cursor-pointer" role="switch">
<span className="w-5 h-5 bg-surface-container-lowest rounded-full shadow-sm"></span>
</button>
</div>
</div>
<div className="flex items-center justify-between pt-space-md mt-space-sm">
<span className="font-code-sm text-code-sm text-secondary flex items-center gap-1">
<span className="material-symbols-outlined text-xs">history</span> 4s ago
            </span>
<a className="inline-flex items-center gap-1 px-space-sm py-1.5 rounded bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-sm text-label-sm" data-path="office-detail" href="#">
<span>Inspect Office</span>
<span className="material-symbols-outlined text-xs">arrow_forward</span>
</a>
</div>
</div>
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
<div>
<div className="flex items-start justify-between gap-space-sm mb-space-sm">
<div className="flex flex-col">
<div className="flex items-center gap-space-xs">
<span className="font-code-sm text-code-sm font-bold text-on-surface">OFFICE 103</span>
<span className="font-code-sm text-code-sm text-secondary">• ESP32-Node-03</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface">Software Development Hub</h3>
</div>
<span className="inline-flex items-center gap-1 px-space-xs py-0.5 rounded-full text-label-sm font-label-sm bg-surface-container-highest text-on-primary-fixed">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed-variant"></span> Normal
              </span>
</div>
<div className="grid grid-cols-2 gap-space-sm my-space-md p-space-sm rounded bg-surface-container-low">
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-secondary">Ambient Temp</span>
<div className="flex items-baseline gap-1">
<span className="font-headline-md text-headline-md text-on-surface font-semibold">22.1</span>
<span className="font-body-sm text-body-sm text-secondary">°C</span>
</div>
<span className="font-code-sm text-code-sm text-secondary">51% Humidity</span>
</div>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-secondary">PIR Occupancy</span>
<div className="flex items-center gap-1.5 mt-0.5">
<span className="w-2 h-2 rounded-full bg-primary-container"></span>
<span className="font-label-md text-label-md text-on-surface font-semibold">Occupied (6)</span>
</div>
<span className="font-code-sm text-code-sm text-secondary truncate">Lead: David Chen</span>
</div>
</div>
<div className="flex items-center justify-between py-space-xs">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded bg-surface-container-high flex items-center justify-center text-on-surface">
<span className="material-symbols-outlined text-lg">lightbulb</span>
</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface">Lighting Relay</span>
<span className="font-code-sm text-code-sm text-secondary">Mode: Auto Sensor</span>
</div>
</div>
<button aria-checked="true" className="node-toggle w-11 h-6 bg-primary-container rounded-full p-0.5 flex items-center justify-end transition-colors cursor-pointer" role="switch">
<span className="w-5 h-5 bg-surface-container-lowest rounded-full shadow-sm"></span>
</button>
</div>
</div>
<div className="flex items-center justify-between pt-space-md mt-space-sm">
<span className="font-code-sm text-code-sm text-secondary flex items-center gap-1">
<span className="material-symbols-outlined text-xs">history</span> 9s ago
            </span>
<a className="inline-flex items-center gap-1 px-space-sm py-1.5 rounded bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-sm text-label-sm" data-path="office-detail" href="#">
<span>Inspect Office</span>
<span className="material-symbols-outlined text-xs">arrow_forward</span>
</a>
</div>
</div>
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
<div>
<div className="flex items-start justify-between gap-space-sm mb-space-sm">
<div className="flex flex-col">
<div className="flex items-center gap-space-xs">
<span className="font-code-sm text-code-sm font-bold text-on-surface">OFFICE 104</span>
<span className="font-code-sm text-code-sm text-secondary">• ESP32-Node-04</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface">Finance & HR Suite</h3>
</div>
<span className="inline-flex items-center gap-1 px-space-xs py-0.5 rounded-full text-label-sm font-label-sm bg-surface-container text-secondary">
<span className="w-1.5 h-1.5 rounded-full bg-outline"></span> Eco Sleep
              </span>
</div>
<div className="grid grid-cols-2 gap-space-sm my-space-md p-space-sm rounded bg-surface-container-low">
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-secondary">Ambient Temp</span>
<div className="flex items-baseline gap-1">
<span className="font-headline-md text-headline-md text-on-surface font-semibold">20.5</span>
<span className="font-body-sm text-body-sm text-secondary">°C</span>
</div>
<span className="font-code-sm text-code-sm text-secondary">Night cycle mode</span>
</div>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-secondary">PIR Occupancy</span>
<div className="flex items-center gap-1.5 mt-0.5">
<span className="w-2 h-2 rounded-full bg-outline"></span>
<span className="font-label-md text-label-md text-secondary font-semibold">Empty (0)</span>
</div>
<span className="font-code-sm text-code-sm text-secondary truncate">No presence detected</span>
</div>
</div>
<div className="flex items-center justify-between py-space-xs">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded bg-surface-container-high flex items-center justify-center text-outline">
<span className="material-symbols-outlined text-lg">lightbulb</span>
</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface">Lighting Relay</span>
<span className="font-code-sm text-code-sm text-secondary">OFF • Standby Low</span>
</div>
</div>
<button aria-checked="false" className="node-toggle w-11 h-6 bg-surface-container-highest rounded-full p-0.5 flex items-center justify-start transition-colors cursor-pointer" role="switch">
<span className="w-5 h-5 bg-surface-container-lowest rounded-full shadow-sm"></span>
</button>
</div>
</div>
<div className="flex items-center justify-between pt-space-md mt-space-sm">
<span className="font-code-sm text-code-sm text-secondary flex items-center gap-1">
<span className="material-symbols-outlined text-xs">history</span> 45s ago
            </span>
<a className="inline-flex items-center gap-1 px-space-sm py-1.5 rounded bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-sm text-label-sm" data-path="office-detail" href="#">
<span>Inspect Office</span>
<span className="material-symbols-outlined text-xs">arrow_forward</span>
</a>
</div>
</div>
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
<div>
<div className="flex items-start justify-between gap-space-sm mb-space-sm">
<div className="flex flex-col">
<div className="flex items-center gap-space-xs">
<span className="font-code-sm text-code-sm font-bold text-on-surface">OFFICE 105</span>
<span className="font-code-sm text-code-sm text-secondary">• ESP32-Node-05</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface">Server & Edge Telemetry</h3>
</div>
<span className="inline-flex items-center gap-1 px-space-xs py-0.5 rounded-full text-label-sm font-label-sm bg-surface-container-highest text-on-primary-fixed">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed-variant"></span> Cold Aisle
              </span>
</div>
<div className="grid grid-cols-2 gap-space-sm my-space-md p-space-sm rounded bg-surface-container-low">
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-secondary">Ambient Temp</span>
<div className="flex items-baseline gap-1">
<span className="font-headline-md text-headline-md text-on-surface font-semibold">19.2</span>
<span className="font-body-sm text-body-sm text-secondary">°C</span>
</div>
<span className="font-code-sm text-code-sm text-secondary">DHT22 High-Precision</span>
</div>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-secondary">PIR Occupancy</span>
<div className="flex items-center gap-1.5 mt-0.5">
<span className="w-2 h-2 rounded-full bg-outline"></span>
<span className="font-label-md text-label-md text-secondary font-semibold">Empty (Secure)</span>
</div>
<span className="font-code-sm text-code-sm text-secondary truncate">Badge auth required</span>
</div>
</div>
<div className="flex items-center justify-between py-space-xs">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded bg-surface-container-high flex items-center justify-center text-outline">
<span className="material-symbols-outlined text-lg">lightbulb</span>
</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface">Lighting Relay</span>
<span className="font-code-sm text-code-sm text-secondary">OFF • Motion-Armed</span>
</div>
</div>
<button aria-checked="false" className="node-toggle w-11 h-6 bg-surface-container-highest rounded-full p-0.5 flex items-center justify-start transition-colors cursor-pointer" role="switch">
<span className="w-5 h-5 bg-surface-container-lowest rounded-full shadow-sm"></span>
</button>
</div>
</div>
<div className="flex items-center justify-between pt-space-md mt-space-sm">
<span className="font-code-sm text-code-sm text-secondary flex items-center gap-1">
<span className="material-symbols-outlined text-xs">history</span> 2s ago
            </span>
<a className="inline-flex items-center gap-1 px-space-sm py-1.5 rounded bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-sm text-label-sm" data-path="office-detail" href="#">
<span>Inspect Office</span>
<span className="material-symbols-outlined text-xs">arrow_forward</span>
</a>
</div>
</div>
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
<div>
<div className="flex items-start justify-between gap-space-sm mb-space-sm">
<div className="flex flex-col">
<div className="flex items-center gap-space-xs">
<span className="font-code-sm text-code-sm font-bold text-on-surface">OFFICE 106</span>
<span className="font-code-sm text-code-sm text-secondary">• ESP32-Node-06</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface">Design & UX Studio</h3>
</div>
<span className="inline-flex items-center gap-1 px-space-xs py-0.5 rounded-full text-label-sm font-label-sm bg-error-container text-on-error-container font-semibold animate-pulse">
<span className="w-1.5 h-1.5 rounded-full bg-error"></span> Overheating
              </span>
</div>
<div className="grid grid-cols-2 gap-space-sm my-space-md p-space-sm rounded bg-surface-container-low">
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-secondary">Ambient Temp</span>
<div className="flex items-baseline gap-1">
<span className="font-headline-md text-headline-md text-error font-bold">25.8</span>
<span className="font-body-sm text-body-sm text-error">°C</span>
</div>
<span className="font-code-sm text-code-sm text-error font-semibold">+2.8°C over limit</span>
</div>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-secondary">PIR Occupancy</span>
<div className="flex items-center gap-1.5 mt-0.5">
<span className="w-2 h-2 rounded-full bg-primary-container"></span>
<span className="font-label-md text-label-md text-on-surface font-semibold">Occupied (3)</span>
</div>
<span className="font-code-sm text-code-sm text-secondary truncate">Lead: Maya Lin</span>
</div>
</div>
<div className="flex items-center justify-between py-space-xs">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded bg-surface-container-high flex items-center justify-center text-on-surface">
<span className="material-symbols-outlined text-lg">lightbulb</span>
</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface">Lighting Relay</span>
<span className="font-code-sm text-code-sm text-secondary">Mode: Manual ON</span>
</div>
</div>
<button aria-checked="true" className="node-toggle w-11 h-6 bg-primary-container rounded-full p-0.5 flex items-center justify-end transition-colors cursor-pointer" role="switch">
<span className="w-5 h-5 bg-surface-container-lowest rounded-full shadow-sm"></span>
</button>
</div>
</div>
<div className="flex items-center justify-between pt-space-md mt-space-sm">
<span className="font-code-sm text-code-sm text-secondary flex items-center gap-1">
<span className="material-symbols-outlined text-xs">history</span> 18s ago
            </span>
<a className="inline-flex items-center gap-1 px-space-sm py-1.5 rounded bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-sm text-label-sm" data-path="office-detail" href="#">
<span>Inspect Office</span>
<span className="material-symbols-outlined text-xs">arrow_forward</span>
</a>
</div>
</div>
</div>
</div>
<div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-desktop mb-space-lg">
<div className="lg:col-span-2 bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between">
<div className="flex items-center justify-between mb-space-sm">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-secondary">sensors</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface">Recent ESP32 Node Events</h3>
</div>
<span className="font-code-sm text-code-sm text-secondary">MQTT Topic: nexus/bms/building_a/#</span>
</div>
<div className="flex flex-col gap-space-xs overflow-hidden">
<div className="flex items-center justify-between p-space-sm rounded bg-surface-container-low hover:bg-surface-container transition-colors">
<div className="flex items-center gap-space-sm">
<span className="w-2 h-2 rounded-full bg-secondary-fixed-variant"></span>
<span className="font-code-sm text-code-sm font-semibold text-on-surface">ESP32-Node-02</span>
<span className="font-body-sm text-body-sm text-secondary">Relay 02 (Fan Actuator) toggled AUTO_ON due to 24.6°C threshold</span>
</div>
<span className="font-code-sm text-code-sm text-secondary">14:32:04</span>
</div>
<div className="flex items-center justify-between p-space-sm rounded bg-surface-container-low hover:bg-surface-container transition-colors">
<div className="flex items-center gap-space-sm">
<span className="w-2 h-2 rounded-full bg-secondary-fixed"></span>
<span className="font-code-sm text-code-sm font-semibold text-on-surface">ESP32-Node-01</span>
<span className="font-body-sm text-body-sm text-secondary">PIR Motion triggered on GPIO 13. State switched to OCCUPIED</span>
</div>
<span className="font-code-sm text-code-sm text-secondary">14:31:52</span>
</div>
<div className="flex items-center justify-between p-space-sm rounded bg-surface-container-low hover:bg-surface-container transition-colors">
<div className="flex items-center gap-space-sm">
<span className="w-2 h-2 rounded-full bg-outline"></span>
<span className="font-code-sm text-code-sm font-semibold text-on-surface">ESP32-Node-05</span>
<span className="font-body-sm text-body-sm text-secondary">DHT22 telemetry packet ingested (19.2°C, 42.1% RH, checksum OK)</span>
</div>
<span className="font-code-sm text-code-sm text-secondary">14:31:40</span>
</div>
</div>
<div className="flex items-center justify-between pt-space-sm mt-space-xs text-body-sm font-body-sm text-secondary">
<a className="font-label-sm text-label-sm text-on-surface font-semibold hover:underline" data-path="activity-history" href="#">Full Log Stream →</a>
</div>
</div>
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between">
<div className="flex items-center justify-between">
<h3 className="font-headline-sm text-headline-sm text-on-surface">Power vs Target</h3>
<span className="font-code-sm text-code-sm text-secondary">Phase A-C Sum</span>
</div>
<div className="my-space-md flex flex-col gap-space-xs">
<div className="flex items-baseline justify-between">
<span className="font-headline-xl text-headline-xl text-on-surface">1.42 <span className="font-body-md text-body-md text-secondary">kW</span></span>
<span className="font-code-sm text-code-sm text-on-primary-fixed bg-surface-container-highest px-2 py-0.5 rounded font-semibold">-18% Baseline</span>
</div>
<div className="flex flex-col gap-1 mt-2">
<div className="flex justify-between font-label-sm text-label-sm text-secondary">
<span>Current Allocation</span>
<span>1.42 kW / 2.50 kW Limit</span>
</div>
<div className="w-full bg-surface-container h-3 rounded-full overflow-hidden flex">
<div className="bg-primary-container h-full rounded-full" style={{'width':'56.8%'}}></div>
</div>
</div>
</div>
<div className="p-space-sm bg-surface-container-low rounded flex items-center justify-between font-label-sm text-label-sm">
<span className="text-secondary">Estimated Daily Run:</span>
<span className="font-code-sm text-code-sm text-on-surface font-semibold">18.4 kWh ($2.76)</span>
</div>
</div>
</div>
</div>
</div>
    </>
  );
}
