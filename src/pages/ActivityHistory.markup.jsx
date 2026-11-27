// Auto-generated from Stitch design: activity_history. Markup only - behaviour lives in ActivityHistory.jsx.
export default function ActivityHistoryMarkup() {
  return (
    <>
<div className="flex flex-col w-full">
<div className="px-space-md sm:px-space-lg lg:px-margin-desktop py-space-lg flex flex-col gap-space-lg">
<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md pb-space-xs">
<div className="flex flex-col">
<div className="flex items-center gap-space-xs text-secondary font-code-sm text-code-sm uppercase tracking-wider mb-1">
<span className="w-2 h-2 rounded-full bg-secondary-fixed animate-ping"></span>
<span>BMS EVENT FEED • REAL-TIME MQTT DAEMON</span>
</div>
<h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">System Telemetry & Audit Logs</h1>
<p className="font-body-md text-body-md text-on-surface-variant max-w-3xl mt-0.5">
          Chronological stream of ESP32 edge microcontroller events, environmental triggers, relay actuation, and access pointage.
        </p>
</div>
<div className="flex items-center gap-space-sm flex-wrap">
<div className="flex items-center gap-space-sm px-space-md py-space-xs rounded-xl bg-surface-container shadow-sm">
<span className="material-symbols-outlined text-secondary text-lg">memory</span>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-secondary uppercase">Ingested Events</span>
<span className="font-headline-sm text-headline-sm text-on-surface font-bold leading-none" id="counter-total">1,482</span>
</div>
</div>
<div className="flex items-center gap-space-sm px-space-md py-space-xs rounded-xl bg-surface-container shadow-sm">
<span className="material-symbols-outlined text-error text-lg">warning</span>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-secondary uppercase">Active Alerts</span>
<span className="font-headline-sm text-headline-sm text-error font-bold leading-none">3 Critical</span>
</div>
</div>

</div>
</div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md">
<div className="lg:col-span-12 bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between">
<div className="flex items-center justify-between mb-space-sm">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-secondary text-base">ssid_chart</span>
<span className="font-label-md text-label-md text-on-surface font-bold">24-Hour Telemetry Distribution</span>
<span className="text-xs px-2 py-0.5 rounded-full bg-surface-container text-secondary font-code-sm">10-sec bins</span>
</div>
<div className="flex items-center gap-space-sm text-label-sm font-label-sm text-secondary">
<span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-on-tertiary-container"></span>Access</span>
<span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-secondary-fixed-variant"></span>Relays</span>
<span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-error"></span>Alerts</span>
</div>
</div>
<div className="w-full h-16 pt-2">
<svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 700 60">
<defs>
<linearGradient id="streamGrad" x1="0" x2="0" y1="0" y2="1">
<stop offset="0%" stopColor="#188ace" stopOpacity="0.35" />
<stop offset="100%" stopColor="#188ace" stopOpacity="0.0" />
</linearGradient>
</defs>
<path d="M0,45 Q20,38 45,40 T90,20 T135,35 T180,10 T225,28 T270,32 T315,14 T360,25 T405,18 T450,42 T495,12 T540,24 T585,38 T630,8 T675,20 L700,16 L700,60 L0,60 Z" fill="url(#streamGrad)" />
<path d="M0,45 Q20,38 45,40 T90,20 T135,35 T180,10 T225,28 T270,32 T315,14 T360,25 T405,18 T450,42 T495,12 T540,24 T585,38 T630,8 T675,20 L700,16" fill="none" stroke="#188ace" strokeLinecap="round" strokeWidth="2.5" />
<circle className="animate-ping" cx="630" cy="8" fill="#ba1a1a" opacity="0.8" r="4.5" />
<circle cx="630" cy="8" fill="#ba1a1a" r="3.5" />
</svg>
</div>
<div className="flex items-center justify-between text-code-sm font-code-sm text-outline mt-2 pt-2 bg-surface-container-low px-space-sm rounded">
<span>T-24h (14:30:00 UTC)</span>
</div>
</div>
</div>
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-md">
<div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-space-sm">
<div className="relative flex-1">
<span className="material-symbols-outlined absolute left-3 top-2.5 text-lg text-outline">search</span>
<input className="w-full h-10 pl-10 pr-3 font-body-sm text-body-sm bg-surface-container-low rounded-lg text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest transition-colors shadow-sm" id="log-search-input" placeholder="Filter by event keyword, office name, or MAC..." type="text" />
</div>
<div className="flex flex-wrap sm:flex-nowrap items-center gap-space-sm">
<div className="relative min-w-[170px] flex-1 sm:flex-initial">
<select className="w-full h-10 px-space-sm bg-surface-container-low text-on-surface font-label-md text-label-md rounded-lg focus:outline-none shadow-sm cursor-pointer appearance-none pr-8" id="event-type-filter">
<option value="ALL">All Event Types</option>
<option value="ACCESS">Access / Pointage</option>
<option value="RELAY">Lighting Relays</option>
<option value="TELEMETRY">Temperature & DHT22</option>
<option value="HARDWARE">ESP32 Hardware</option>
</select>
<span className="material-symbols-outlined absolute right-2.5 top-2.5 text-base text-outline pointer-events-none">expand_more</span>
</div>
<div className="relative min-w-[140px] flex-1 sm:flex-initial">
<select className="w-full h-10 px-space-sm bg-surface-container-low text-on-surface font-label-md text-label-md rounded-lg focus:outline-none shadow-sm cursor-pointer appearance-none pr-8" id="severity-filter">
<option value="ALL">All Severities</option>
<option value="NORMAL">Normal</option>
<option value="WARNING">Warning</option>
<option value="CRITICAL">Critical</option>
<option value="INFO">Info</option>
</select>
<span className="material-symbols-outlined absolute right-2.5 top-2.5 text-base text-outline pointer-events-none">expand_more</span>
</div>


</div>
</div>
</div>
<div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden flex flex-col">
<div className="overflow-x-auto">
<table className="w-full text-left" id="events-table">
<thead className="bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
<tr>
<th className="py-3 px-4 min-w-[160px]" scope="col">Timestamp (UTC)</th>
<th className="py-3 px-4 min-w-[130px]" scope="col">Event Type</th>
<th className="py-3 px-4 min-w-[280px]" scope="col">Event Description & Payload</th>
<th className="py-3 px-4 min-w-[180px]" scope="col">Office & Sector</th>
<th className="py-3 px-4 min-w-[110px]" scope="col">Severity</th>
<th className="py-3 px-4 min-w-[170px]" scope="col">Source Hardware</th>
<th className="py-3 px-4 text-right min-w-[80px]" scope="col">Audit Trace</th>
</tr>
</thead>
<tbody className="font-body-md text-body-md divide-y-0 text-on-surface" id="events-tbody">
<tr className="hover:bg-surface-container-low transition-colors duration-150 group" data-severity="NORMAL" data-type="ACCESS">
<td className="py-3 px-4 whitespace-nowrap">
<div className="flex items-center gap-2">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed-variant"></span>
<span className="font-code-sm text-code-sm text-on-surface font-semibold">2024-10-24 14:31:52</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold">
<span className="material-symbols-outlined text-xs">badge</span>
<span>Access</span>
</span>
</td>
<td className="py-3 px-4">
<div className="flex flex-col">
<span className="font-semibold text-on-surface">Employee entered an office</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Elena Rostova badged via RFID tag #UID-8902A • Turnstile unlock 3.2s</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<div className="flex items-center gap-1.5 font-label-md text-label-md">
<span className="material-symbols-outlined text-base text-secondary">meeting_room</span>
<span className="font-semibold text-on-surface">Executive Suite 101</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-surface-container text-on-surface font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed-variant"></span>
<span>Normal</span>
</span>
</td>
<td className="py-3 px-4 whitespace-nowrap font-code-sm text-code-sm text-secondary">
<span className="font-semibold text-on-surface">ESP32-Node-01</span>
<span className="text-xs text-outline block"></span>
</td>
<td className="py-3 px-4 text-right whitespace-nowrap">
<button className="p-1 rounded text-secondary hover:text-on-surface hover:bg-surface-container transition-colors" title="Inspect RAW Hex" type="button">
<span className="material-symbols-outlined text-base">terminal</span>
</button>
</td>
</tr>
<tr className="hover:bg-surface-container-low transition-colors duration-150 group" data-severity="NORMAL" data-type="RELAY">
<td className="py-3 px-4 whitespace-nowrap">
<div className="flex items-center gap-2">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed-variant"></span>
<span className="font-code-sm text-code-sm text-on-surface font-semibold">2024-10-24 14:30:18</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-secondary-fixed font-label-sm text-label-sm font-semibold">
<span className="material-symbols-outlined text-xs">power</span>
<span>Relay Coil</span>
</span>
</td>
<td className="py-3 px-4">
<div className="flex flex-col">
<span className="font-semibold text-on-surface">Light turned ON</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Relay Ch. 2 toggled by PIR Motion Detector • Luminaire Group A active (100% PWM)</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<div className="flex items-center gap-1.5 font-label-md text-label-md">
<span className="material-symbols-outlined text-base text-secondary">biotech</span>
<span className="font-semibold text-on-surface">Hardware Lab 102</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-surface-container text-on-surface font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed-variant"></span>
<span>Normal</span>
</span>
</td>
<td className="py-3 px-4 whitespace-nowrap font-code-sm text-code-sm text-secondary">
<span className="font-semibold text-on-surface">ESP32-Node-02</span>
<span className="text-xs text-outline block"></span>
</td>
<td className="py-3 px-4 text-right whitespace-nowrap">
<button className="p-1 rounded text-secondary hover:text-on-surface hover:bg-surface-container transition-colors" title="Inspect RAW Hex" type="button">
<span className="material-symbols-outlined text-base">terminal</span>
</button>
</td>
</tr>
<tr className="hover:bg-surface-container-low transition-colors duration-150 group" data-severity="NORMAL" data-type="TELEMETRY">
<td className="py-3 px-4 whitespace-nowrap">
<div className="flex items-center gap-2">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed-variant"></span>
<span className="font-code-sm text-code-sm text-on-surface font-semibold">2024-10-24 14:28:44</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container-highest text-on-tertiary-fixed-variant font-label-sm text-label-sm font-semibold">
<span className="material-symbols-outlined text-xs">device_thermostat</span>
<span>Telemetry</span>
</span>
</td>
<td className="py-3 px-4">
<div className="flex flex-col">
<span className="font-semibold text-on-surface">Temperature changed</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">DHT22 reading shifted to 22.4°C • Relative humidity 48.1% • HVAC stable</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<div className="flex items-center gap-1.5 font-label-md text-label-md">
<span className="material-symbols-outlined text-base text-secondary">terminal</span>
<span className="font-semibold text-on-surface">Software Dev Hub 103</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-surface-container text-on-surface font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed-variant"></span>
<span>Normal</span>
</span>
</td>
<td className="py-3 px-4 whitespace-nowrap font-code-sm text-code-sm text-secondary">
<span className="font-semibold text-on-surface">ESP32-Node-03</span>
<span className="text-xs text-outline block"></span>
</td>
<td className="py-3 px-4 text-right whitespace-nowrap">
<button className="p-1 rounded text-secondary hover:text-on-surface hover:bg-surface-container transition-colors" title="Inspect RAW Hex" type="button">
<span className="material-symbols-outlined text-base">terminal</span>
</button>
</td>
</tr>
<tr className="bg-error-container/20 hover:bg-error-container/30 transition-colors duration-150 group" data-severity="CRITICAL" data-type="TELEMETRY">
<td className="py-3 px-4 whitespace-nowrap">
<div className="flex items-center gap-2">
<span className="w-2 h-2 rounded-full bg-error animate-pulse"></span>
<span className="font-code-sm text-code-sm text-error font-bold">2024-10-24 14:25:02</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-error-container text-error font-label-sm text-label-sm font-semibold">
<span className="material-symbols-outlined text-xs">local_fire_department</span>
<span>Telemetry Alert</span>
</span>
</td>
<td className="py-3 px-4">
<div className="flex flex-col">
<span className="font-semibold text-error">Temperature warning detected</span>
<span className="font-body-sm text-body-sm text-on-surface">Design Studio 106 exceeded 25.5°C threshold [25.8°C recorded] • VAV damper override queued</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<div className="flex items-center gap-1.5 font-label-md text-label-md">
<span className="material-symbols-outlined text-base text-error">palette</span>
<span className="font-bold text-on-surface">Design Studio 106</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-error text-on-error font-label-sm text-label-sm font-bold shadow-sm">
<span className="w-1.5 h-1.5 rounded-full bg-surface-container-lowest"></span>
<span>Critical</span>
</span>
</td>
<td className="py-3 px-4 whitespace-nowrap font-code-sm text-code-sm text-secondary">
<span className="font-semibold text-error">ESP32-Node-06</span>
<span className="text-xs text-outline block"></span>
</td>
<td className="py-3 px-4 text-right whitespace-nowrap">

</td>
</tr>
<tr className="bg-surface-container-highest/30 hover:bg-surface-container-highest/60 transition-colors duration-150 group" data-severity="WARNING" data-type="HARDWARE">
<td className="py-3 px-4 whitespace-nowrap">
<div className="flex items-center gap-2">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span>
<span className="font-code-sm text-code-sm text-on-surface font-semibold">2024-10-24 14:19:30</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-secondary-fixed font-label-sm text-label-sm font-semibold">
<span className="material-symbols-outlined text-xs">wifi_find</span>
<span>Hardware</span>
</span>
</td>
<td className="py-3 px-4">
<div className="flex flex-col">
<span className="font-semibold text-on-surface">ESP32 device disconnected or reconnected</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">ESP32-Node-07 transient reconnect ACK after 120ms ping • WiFi channel swap detected</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<div className="flex items-center gap-1.5 font-label-md text-label-md">
<span className="material-symbols-outlined text-base text-secondary">lan</span>
<span className="font-semibold text-on-surface">Corridor North 107</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-surface-container-high text-on-surface font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
<span>Warning</span>
</span>
</td>
<td className="py-3 px-4 whitespace-nowrap font-code-sm text-code-sm text-secondary">
<span className="font-semibold text-on-surface">ESP32-Node-07</span>
<span className="text-xs text-outline block"></span>
</td>
<td className="py-3 px-4 text-right whitespace-nowrap">
<button className="p-1 rounded text-secondary hover:text-on-surface hover:bg-surface-container transition-colors" title="Inspect RAW Hex" type="button">
<span className="material-symbols-outlined text-base">terminal</span>
</button>
</td>
</tr>
<tr className="hover:bg-surface-container-low transition-colors duration-150 group" data-severity="NORMAL" data-type="RELAY">
<td className="py-3 px-4 whitespace-nowrap">
<div className="flex items-center gap-2">
<span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
<span className="font-code-sm text-code-sm text-on-surface font-semibold">2024-10-24 14:14:05</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-secondary-fixed font-label-sm text-label-sm font-semibold">
<span className="material-symbols-outlined text-xs">power_off</span>
<span>Relay Coil</span>
</span>
</td>
<td className="py-3 px-4">
<div className="flex flex-col">
<span className="font-semibold text-on-surface">Light turned OFF</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Relay Ch. 4 auto-shutdown due to 30m inactivity in Finance Suite 104 • Saved 140W</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<div className="flex items-center gap-1.5 font-label-md text-label-md">
<span className="material-symbols-outlined text-base text-secondary">account_balance</span>
<span className="font-semibold text-on-surface">Finance Suite 104</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-surface-container text-on-surface font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
<span>Normal</span>
</span>
</td>
<td className="py-3 px-4 whitespace-nowrap font-code-sm text-code-sm text-secondary">
<span className="font-semibold text-on-surface">ESP32-Node-04</span>
<span className="text-xs text-outline block"></span>
</td>
<td className="py-3 px-4 text-right whitespace-nowrap">
<button className="p-1 rounded text-secondary hover:text-on-surface hover:bg-surface-container transition-colors" title="Inspect RAW Hex" type="button">
<span className="material-symbols-outlined text-base">terminal</span>
</button>
</td>
</tr>
<tr className="hover:bg-surface-container-low transition-colors duration-150 group" data-severity="INFO" data-type="ACCESS">
<td className="py-3 px-4 whitespace-nowrap">
<div className="flex items-center gap-2">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
<span className="font-code-sm text-code-sm text-on-surface font-semibold">2024-10-24 14:02:11</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold">
<span className="material-symbols-outlined text-xs">badge</span>
<span>Access</span>
</span>
</td>
<td className="py-3 px-4">
<div className="flex flex-col">
<span className="font-semibold text-on-surface">Employee left an office</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Dave Kitter departed Room 102 • PIR motion low • Presence count decremented to 0</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<div className="flex items-center gap-1.5 font-label-md text-label-md">
<span className="material-symbols-outlined text-base text-secondary">biotech</span>
<span className="font-semibold text-on-surface">Hardware Lab 102</span>
</div>
</td>
<td className="py-3 px-4 whitespace-nowrap">
<span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-surface-container text-on-surface font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
<span>Info</span>
</span>
</td>
<td className="py-3 px-4 whitespace-nowrap font-code-sm text-code-sm text-secondary">
<span className="font-semibold text-on-surface">ESP32-Node-02</span>
<span className="text-xs text-outline block"></span>
</td>
<td className="py-3 px-4 text-right whitespace-nowrap">
<button className="p-1 rounded text-secondary hover:text-on-surface hover:bg-surface-container transition-colors" title="Inspect RAW Hex" type="button">
<span className="material-symbols-outlined text-base">terminal</span>
</button>
</td>
</tr>
</tbody>
</table>
</div>
<div className="px-space-md py-space-sm bg-surface-container-low flex flex-col sm:flex-row items-center justify-between gap-space-sm">
<div className="flex items-center gap-2 text-code-sm font-code-sm text-secondary">
<span className="material-symbols-outlined text-base">receipt_long</span>
<span>Buffer capacity: 10,000 logs (Memory pinned) • Auto-trim FIFO</span>
</div>
<div className="flex items-center gap-space-xs font-label-sm text-label-sm">
<button className="px-3 py-1 rounded bg-surface-container-lowest text-on-surface shadow-sm disabled:opacity-40" disabled="">Previous</button>
<span className="px-2 text-secondary">Page 1 of 212</span>
<button className="px-3 py-1 rounded bg-surface-container-lowest text-on-surface shadow-sm hover:bg-surface-container-high transition-colors">Next</button>
</div>
</div>
</div>

</div>
</div>
    </>
  );
}
