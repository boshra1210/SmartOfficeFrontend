// Auto-generated from Stitch design: individual_office_detail. Markup only - behaviour lives in OfficeDetail.jsx.
export default function OfficeDetailMarkup() {
  return (
    <>
<div className="flex flex-col w-full">
<div className="px-space-md lg:px-space-xl pt-space-md pb-space-sm flex flex-wrap items-center justify-between gap-space-sm">
<nav aria-label="Breadcrumb" className="flex items-center gap-space-xs font-label-md text-label-md text-secondary">
<a className="hover:text-on-surface transition-colors flex items-center gap-1" href="#">
<span className="material-symbols-outlined text-base">domain</span>
<span>Offices</span>
</a>
<span className="material-symbols-outlined text-xs text-outline">chevron_right</span>
<span className="text-on-surface font-semibold">Office 101 - Executive Boardroom</span>
</nav>
<div className="flex items-center gap-space-sm">


</div>
</div>
<div className="px-space-md lg:px-space-xl pb-space-xl flex flex-col gap-space-lg">
<div className="relative overflow-hidden rounded-xl bg-primary-container text-inverse-on-surface shadow-md">
<div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#bec5e5_1px,transparent_1px)] [background-size:16px_16px]"></div>
<div className="relative z-10 p-space-lg lg:p-space-xl flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg">
<div className="max-w-3xl flex flex-col gap-space-xs">
<div className="flex flex-wrap items-center gap-space-xs mb-1">
<span className="px-space-xs py-0.5 rounded text-code-sm font-code-sm font-bold bg-tertiary-container text-on-tertiary-container tracking-wider uppercase">ZONE 1 • LEVEL 3</span>
<span className="px-space-xs py-0.5 rounded text-code-sm font-code-sm bg-inverse-surface text-secondary-fixed font-medium">BMS NODE ID: ESP32-BR-101</span>
</div>
<h1 className="font-headline-xl text-headline-xl text-surface-container-lowest tracking-tight">Office 101 – Executive Boardroom</h1>
<p className="font-body-md text-body-md text-primary-fixed-dim max-w-2xl leading-relaxed">
            Primary executive meeting facility equipped with dual ESP32 multi-sensor nodes, automated solid-state relay lighting, and high-accuracy DHT22 climate telemetry with PIR continuous occupancy polling.
          </p>
<div className="mt-space-sm pt-space-sm flex flex-wrap items-center gap-x-space-md gap-y-1 text-code-sm font-code-sm text-surface-container-highest">
<div className="flex items-center gap-1.5">
<span className="w-2 h-2 rounded-full bg-secondary-fixed animate-pulse"></span>
<span className="font-bold text-surface-container-lowest">ESP32-Node-01</span>
<span className="text-on-primary-container">(Online • IP 192.168.1.101 • RSSI -58 dBm)</span>
</div>
<span className="text-on-primary-container hidden sm:inline">•</span>
<div className="flex items-center gap-1 text-primary-fixed">
<span className="material-symbols-outlined text-sm">schedule</span>
<span>Uptime: 14d 06h 22m</span>
</div>
</div>
</div>
<div className="flex flex-wrap lg:flex-col items-start lg:items-end gap-space-xs flex-shrink-0">
<div className="flex items-center gap-space-xs px-space-md py-1.5 rounded-full bg-surface-container text-on-surface shadow-sm font-label-md text-label-md">
<span className="w-2.5 h-2.5 rounded-full bg-on-tertiary-container animate-pulse"></span>
<span className="font-bold">Occupied</span>
<span className="text-secondary text-body-sm">(4 persons)</span>
</div>
<div className="flex items-center gap-space-xs px-space-md py-1.5 rounded-full bg-surface-container-high text-on-surface shadow-sm font-label-md text-label-md">
<span className="material-symbols-outlined text-base text-secondary">device_thermostat</span>
<span>Normal Climate:</span>
<span className="font-bold text-on-surface">21.8°C</span>
</div>
<div className="flex items-center gap-space-xs px-space-md py-1.5 rounded-full bg-surface-container-highest text-on-primary-fixed shadow-sm font-label-md text-label-md transition-colors" id="relayStatusChip">
<span className="material-symbols-outlined text-base text-on-tertiary-container">electric_bolt</span>
<span>Relay 1:</span>
<span className="font-bold" id="relayStatusText">ENGAGED (ON)</span>
</div>
</div>
</div>
</div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
<div className="lg:col-span-5 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
<div className="flex flex-col gap-space-md">
<div className="flex items-center justify-between pb-space-xs">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-xl text-on-surface">thermostat_auto</span>
<div>
<h3 className="font-headline-sm text-headline-sm text-on-surface">Climate & Telemetry</h3>
<p className="font-label-sm text-label-sm text-secondary">DHT22 Digital Probe (GPIO 21)</p>
</div>
</div>
<span className="px-space-xs py-0.5 rounded bg-surface-container-high text-on-surface font-code-sm text-code-sm font-semibold">2s INTERVAL</span>
</div>
<div className="bg-surface-container-low rounded-lg p-space-md flex items-center justify-between relative overflow-hidden">
<div className="flex flex-col z-10">
<span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Current Ambient Temp</span>
<div className="flex items-baseline gap-1 mt-1">
<span className="font-headline-xl text-headline-xl text-on-surface tracking-tight" id="liveTempDisplay">21.8</span>
<span className="font-headline-md text-headline-md text-secondary">°C</span>
</div>
<div className="flex items-center gap-1.5 mt-1 text-code-sm font-code-sm text-secondary">
<span className="material-symbols-outlined text-sm text-on-tertiary-container">tune</span>
<span>Set point: <strong>22.0°C</strong></span>
<span className="px-1 py-0.5 rounded bg-surface-container-highest text-on-primary-fixed text-[10px] font-bold">Delta -0.2°C</span>
</div>
</div>
<div className="relative w-28 h-28 flex items-center justify-center">
<svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
<circle className="text-surface-container-highest fill-none" cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" />
<circle className="text-on-surface fill-none transition-all duration-700" cx="50" cy="50" r="40" stroke="currentColor" strokeDasharray="251.2" strokeDashoffset="65" strokeLinecap="round" strokeWidth="8" />
</svg>
<div className="absolute flex flex-col items-center justify-center">
<span className="material-symbols-outlined text-lg text-secondary">air</span>
<span className="font-label-sm text-label-sm font-bold text-on-surface">HVAC IDLE</span>
</div>
</div>
</div>
<div className="grid grid-cols-2 gap-space-sm">
<div className="bg-surface-container-low rounded-lg p-space-sm flex flex-col justify-between">
<div className="flex items-center justify-between text-secondary">
<span className="font-label-sm text-label-sm">Relative Humidity</span>
<span className="material-symbols-outlined text-base">water_drop</span>
</div>
<div className="mt-space-xs flex items-baseline justify-between">
<span className="font-headline-md text-headline-md text-on-surface">48<span className="text-body-sm text-secondary ml-0.5">% RH</span></span>
<span className="font-label-sm text-label-sm text-secondary font-semibold">Optimal</span>
</div>
<div className="w-full bg-surface-container-highest h-1.5 rounded-full mt-2 overflow-hidden">
<div className="bg-secondary-container h-full w-[48%] rounded-full"></div>
</div>
</div>
<div className="bg-surface-container-low rounded-lg p-space-sm flex flex-col justify-between">
<div className="flex items-center justify-between text-secondary">
<span className="font-label-sm text-label-sm">Air Quality</span>
<span className="material-symbols-outlined text-base">co2</span>
</div>
<div className="mt-space-xs flex items-baseline justify-between">
<span className="font-headline-md text-headline-md text-on-surface">42<span className="text-body-sm text-secondary ml-0.5">AQI</span></span>
<span className="px-1.5 py-0.2 rounded font-label-sm text-label-sm bg-surface-container-highest text-on-primary-fixed">Good</span>
</div>
<div className="w-full bg-surface-container-highest h-1.5 rounded-full mt-2 overflow-hidden">
<div className="bg-primary-container h-full w-[28%] rounded-full"></div>
</div>
</div>
</div>
<div className="bg-surface-container-low rounded-lg p-space-md flex flex-col gap-space-xs">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md font-semibold text-on-surface">12-Hour Temperature Cycle</span>
<div className="flex items-center gap-space-sm font-code-sm text-code-sm text-secondary">
<span>Min: <strong className="text-on-surface">20.4°C</strong></span>
<span>Max: <strong className="text-on-surface">22.6°C</strong></span>
</div>
</div>
<div className="relative w-full h-24 mt-2">
<svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 400 90">
<defs>
<linearGradient id="tempGradient" x1="0%" x2="0%" y1="0%" y2="100%">
<stop offset="0%" stopColor="#131a33" stopOpacity="0.18" />
<stop offset="100%" stopColor="#131a33" stopOpacity="0.0" />
</linearGradient>
</defs>
<line stroke="#c6c6ce" strokeDasharray="3,3" strokeWidth="0.5" x1="0" x2="400" y1="15" y2="15" />
<line stroke="#c6c6ce" strokeDasharray="3,3" strokeWidth="0.5" x1="0" x2="400" y1="45" y2="45" />
<line stroke="#c6c6ce" strokeDasharray="3,3" strokeWidth="0.5" x1="0" x2="400" y1="75" y2="75" />
<path d="M 0,65 Q 40,75 80,68 T 160,50 T 240,32 T 320,40 T 400,38 L 400,90 L 0,90 Z" fill="url(#tempGradient)" />
<path d="M 0,65 Q 40,75 80,68 T 160,50 T 240,32 T 320,40 T 400,38" fill="none" stroke="#131a33" strokeLinecap="round" strokeWidth="2.5" />
<circle className="fill-surface-container-lowest stroke-on-surface stroke-2" cx="240" cy="32" r="3.5" />
<circle className="fill-primary stroke-surface-container-lowest stroke-2" cx="400" cy="38" r="4" />
</svg>
</div>
<div className="flex justify-between text-code-sm font-code-sm text-secondary pt-1">
<span>02:00</span>
<span>05:00</span>
<span>08:00</span>
<span>11:00</span>
<span className="font-bold text-on-surface">Now (14:32)</span>
</div>
</div>
</div>
<div className="pt-space-sm flex items-center justify-between text-code-sm font-code-sm text-secondary">
<span>ADC Bus: I2C Wire @ 400kHz</span>
<span className="flex items-center gap-1 text-on-surface font-medium">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span> Checksum Valid (0x9A)
          </span>
</div>
</div>
<div className="lg:col-span-4 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
<div className="flex flex-col gap-space-md">
<div className="flex items-center justify-between pb-space-xs">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-xl text-on-surface">lightbulb</span>
<div>
<h3 className="font-headline-sm text-headline-sm text-on-surface">Lighting Actuator</h3>
<p className="font-label-sm text-label-sm text-secondary">Opto-Isolated Relay (GPIO 16)</p>
</div>
</div>
<span className="px-space-xs py-0.5 rounded bg-surface-container text-on-surface font-code-sm text-code-sm font-semibold" id="relayCoilBadge">COIL: ENERGIZED</span>
</div>
<div className="rounded-lg p-space-md bg-surface-container-low transition-colors duration-300 flex items-center justify-between" id="relayStatusBox">
<div className="flex items-center gap-space-md">
<div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center transition-colors" id="relayBulbIconWrap">
<span className="material-symbols-outlined text-2xl text-on-surface" id="relayBulbIcon" style={{ fontVariationSettings: "'FILL' 1" }}>light</span>
</div>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-secondary">RELAY 1 LOAD</span>
<span className="font-headline-md text-headline-md text-on-surface" id="relayLoadStateText">LIGHTS ON</span>
<span className="font-code-sm text-code-sm text-secondary">180W High-CRI LED Arrays</span>
</div>
</div>
<button className="px-space-md py-2 rounded bg-primary text-on-primary hover:bg-inverse-surface font-label-md text-label-md transition-all active:scale-95 shadow-sm" id="toggleRelayBtn">
              TURN OFF
            </button>
</div>
<div className="flex flex-col gap-space-xs">
<span className="font-label-sm text-label-sm font-semibold text-secondary uppercase tracking-wider">Control Profile Mode</span>
<div className="flex rounded-lg bg-surface-container p-1 gap-1">
<button className="flex-1 py-1.5 rounded text-label-md font-label-md bg-surface-container-lowest text-on-surface shadow-sm font-bold transition-all" id="modeAutoBtn">
                Auto PIR Motion
              </button>
<button className="flex-1 py-1.5 rounded text-label-md font-label-md text-secondary hover:text-on-surface transition-all" id="modeManualBtn">
                Manual Override
              </button>
</div>
</div>
<div className="flex flex-col gap-space-xs pt-space-xs">
<div className="flex items-center justify-between font-label-md text-label-md">
<span className="text-on-surface">Lumen Output (PWM Pin 17)</span>
<span className="font-bold text-on-surface" id="dimmerValueLabel">85%</span>
</div>
<input className="w-full h-2 bg-surface-container-high rounded appearance-none cursor-pointer accent-primary" id="dimmerSlider" max="100" min="0" type="range" defaultValue="85" />
<div className="flex justify-between text-code-sm font-code-sm text-secondary">
<span>0% (Off)</span>
<span>50% (Eco)</span>
<span>100% (Full)</span>
</div>
</div>
<div className="flex flex-col gap-space-xs">
<span className="font-label-sm text-label-sm font-semibold text-secondary uppercase tracking-wider">Scene Selectors</span>
<div className="grid grid-cols-3 gap-space-xs">
<button className="scene-btn px-2 py-2 rounded bg-surface-container hover:bg-surface-container-high text-on-surface text-label-sm font-label-sm flex flex-col items-center gap-1 transition-all" data-dim="30" data-scene="Presentation">
<span className="material-symbols-outlined text-base">slideshow</span>
<span>Presentation</span>
</button>
<button className="scene-btn px-2 py-2 rounded bg-primary text-on-primary text-label-sm font-label-sm flex flex-col items-center gap-1 shadow-sm font-bold transition-all" data-dim="85" data-scene="Normal">
<span className="material-symbols-outlined text-base">wb_sunny</span>
<span>Normal</span>
</button>
<button className="scene-btn px-2 py-2 rounded bg-surface-container hover:bg-surface-container-high text-on-surface text-label-sm font-label-sm flex flex-col items-center gap-1 transition-all" data-dim="65" data-scene="Conference">
<span className="material-symbols-outlined text-base">video_camera_front</span>
<span>Video Conf</span>
</button>
</div>
</div>
</div>
<div className="pt-space-md text-code-sm font-code-sm text-secondary flex items-center justify-between border-t border-transparent">
<span>Relay Switch Cycles: 3,412</span>
<span className="text-secondary font-medium">Thermal Load: Nominal</span>
</div>
</div>
<div className="lg:col-span-3 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
<div className="flex flex-col gap-space-md">
<div className="flex items-center justify-between pb-space-xs">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-xl text-on-surface">groups</span>
<div>
<h3 className="font-headline-sm text-headline-sm text-on-surface">Occupancy</h3>
<p className="font-label-sm text-label-sm text-secondary">Infrared Passive Array</p>
</div>
</div>
<span className="w-2.5 h-2.5 rounded-full bg-secondary-fixed animate-ping"></span>
</div>
<div className="p-space-md bg-surface-container-low rounded-lg flex flex-col gap-1">
<span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Active Presence</span>
<div className="flex items-baseline justify-between">
<div className="flex items-baseline gap-1">
<span className="font-headline-xl text-headline-xl text-on-surface">4</span>
<span className="font-body-md text-body-md text-secondary">/ 12 Capacity</span>
</div>
<span className="px-2 py-0.5 rounded font-label-sm text-label-sm bg-surface-container text-on-surface font-semibold">33% Load</span>
</div>
<p className="font-code-sm text-code-sm text-secondary mt-1">PIR Motion Active on GPIO 13 (High Pulse)</p>
</div>
<div className="flex items-center justify-between p-space-sm rounded-lg bg-surface-container-low">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-lg text-secondary">timelapse</span>
<span className="font-label-md text-label-md text-secondary">Session Duration</span>
</div>
<span className="font-headline-sm text-headline-sm text-on-surface">1h 24m</span>
</div>
<div className="flex flex-col gap-space-xs">
<span className="font-label-sm text-label-sm font-semibold text-secondary uppercase tracking-wider">Facility Lead & Host</span>
<div className="flex items-center gap-space-sm p-space-sm rounded-lg bg-surface-container">
<img className="w-11 h-11 rounded-full object-cover shadow-sm flex-shrink-0" data-alt="Corporate headshot portrait of Sarah Jenkins, Vice President of Operations, wearing navy blue executive business attire in a modern architectural boardroom office with warm soft rim lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6VtOKFtLciBgKSC2tf-_3dhC2SJ38dCPk2_qve3owxpFIiuTz9-YM0peOLVe_rFprgMhRSgi42NymI2Kg6MSkq4kMHXmoI2IMr5Ode2rR_y96GvUslPXQ6jl2okChDV8e-kKgQ6bvcbQLrB8XCj9P3vTo8_SZPE-JcXGYPTs8JV0yoNWqKiUoJOekcYG3e9bFEz9ILHLfYiRr1a3JZs2TKJyIrEphpfpky6nK38c" />
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md font-bold text-on-surface truncate">Sarah Jenkins</span>
<span className="font-label-sm text-label-sm text-secondary truncate">VP of Operations</span>
<span className="font-code-sm text-code-sm text-on-secondary-container mt-0.5">Badge #NX-9014</span>
</div>
</div>
</div>
<div className="rounded-lg p-space-sm bg-surface-container-high/60 flex flex-col gap-1 text-label-sm font-label-sm">
<div className="flex items-center justify-between text-on-surface">
<span>Next Reservation:</span>
<span className="font-bold">16:00 UTC</span>
</div>
<span className="text-secondary truncate">Q4 Operations Review • C-Suite</span>
</div>
</div>
<div className="pt-space-sm text-code-sm font-code-sm text-secondary flex items-center justify-between">
<span>Door Sensor: Latch Closed</span>
<span className="material-symbols-outlined text-sm text-on-surface">lock</span>
</div>
</div>
</div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
<div className="lg:col-span-6 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
<div>
<div className="flex items-center justify-between pb-space-md">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-xl text-on-surface">badge</span>
<div>
<h3 className="font-headline-sm text-headline-sm text-on-surface">Attendance & Badge Records</h3>
<p className="font-label-sm text-label-sm text-secondary">RFID NFC Reader (MFRC522 • SPI)</p>
</div>
</div>
<span className="px-space-xs py-0.5 rounded bg-surface-container text-on-surface font-code-sm text-code-sm font-bold">TODAY</span>
</div>
<div className="overflow-x-auto">
<table className="w-full text-left border-collapse">
<thead>
<tr className="bg-surface-container-low text-secondary font-label-sm text-label-sm uppercase tracking-wider">
<th className="py-2.5 px-space-sm rounded-l">Badge / User</th>
<th className="py-2.5 px-space-sm">Designation</th>
<th className="py-2.5 px-space-sm">Time</th>
<th className="py-2.5 px-space-sm rounded-r text-right">Event Status</th>
</tr>
</thead>
<tbody className="divide-y divide-surface-container font-body-sm text-body-sm">
<tr className="hover:bg-surface-container-low/60 transition-colors">
<td className="py-space-sm px-space-sm flex items-center gap-2">
<img className="w-7 h-7 rounded-full object-cover" data-alt="Professional avatar portrait of Alex Wong, Senior Systems Architect in tech executive boardroom setting with soft neutral background lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzzc5AsFIrD8O0QdJmqBYaKnq3IylI1K6xHlsLiS4NcPFza-b3ABzq4WedW5wP2Q5UGFjKRiWLmTj_QjCXnlecwYjygsAZ5BMl1PDOOwAH2z_sHqpuz3o7kwPsfw8FZaw21DhVJCesCPTFhTZRjgUJdcUyURl3JyWEApnvTPUIdgv7yzOp-z1NxAm1jI2CPgJ8k1gSpuX8hnjbgTvM53VfaXCPUip1ktDY8e0GzsA" />
<div>
<div className="font-label-md text-label-md font-semibold text-on-surface">Alex Wong</div>
<div className="font-code-sm text-code-sm text-secondary">UID: 04:A2:89:FE</div>
</div>
</td>
<td className="py-space-sm px-space-sm text-on-surface">Principal Architect</td>
<td className="py-space-sm px-space-sm font-code-sm text-code-sm text-secondary">09:15:22</td>
<td className="py-space-sm px-space-sm text-right">
<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded font-label-sm text-label-sm bg-surface-container text-on-surface font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span> Entered
                    </span>
</td>
</tr>
<tr className="hover:bg-surface-container-low/60 transition-colors">
<td className="py-space-sm px-space-sm flex items-center gap-2">
<img className="w-7 h-7 rounded-full object-cover" data-alt="Professional avatar portrait of Elena Rostova, Senior Facilities Director standing in modern high-tech enterprise facility corridor." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAx5c8Sij3ma0U1CeoAVWDcDeeli-84NU2ves1QP9Q9aVfL1ckmFL_U4IfbyXOOQHflta1KZm8mLs6KyfV0MZL2z-Mp92WijYR2T9pYMDev1aAZah82PYy85X8lFFPhMP4iT5br7LbzPvsgBfRjiD-7kQ9hbtmSJNxP-nIIaJVZi9KBb69D9TvzB63w2W6u9vNbCQSC9aU5xQYAV_B-7LQhyyHGBtDnaQMDY1WHVB0" />
<div>
<div className="font-label-md text-label-md font-semibold text-on-surface">Elena Rostova</div>
<div className="font-code-sm text-code-sm text-secondary">UID: 12:C4:47:11</div>
</div>
</td>
<td className="py-space-sm px-space-sm text-on-surface">Facilities Director</td>
<td className="py-space-sm px-space-sm font-code-sm text-code-sm text-secondary">08:58:10</td>
<td className="py-space-sm px-space-sm text-right">
<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded font-label-sm text-label-sm bg-surface-container text-on-surface font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span> Entered
                    </span>
</td>
</tr>
<tr className="hover:bg-surface-container-low/60 transition-colors">
<td className="py-space-sm px-space-sm flex items-center gap-2">
<img className="w-7 h-7 rounded-full object-cover" data-alt="Professional executive photo of Sarah Jenkins, Vice President Operations, sitting with clipboard in glass conference office." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAk98uZlW0OHgUjOMZN-D3uYZI1M203Kf8WvpxdGkScwRa0Qvk3GijRyTCh7WjDO4UGM21r6nzwCsuglQCHvECPNAoK6FvNJwCi_uAZyumnSLXUcylekxZRVUgZV_ufp8xf1x1PNhy51VfwGjaZgh_bHz6w6KYOx55xCMfze6vTR32BX8iGVaGonrlQa2kbDJGrBUqel0k5CUHNSg8-eMCZhVJXCF0vMmLnf-0M52U" />
<div>
<div className="font-label-md text-label-md font-semibold text-on-surface">Sarah Jenkins</div>
<div className="font-code-sm text-code-sm text-secondary">UID: 99:01:A5:7B</div>
</div>
</td>
<td className="py-space-sm px-space-sm text-on-surface">VP Operations</td>
<td className="py-space-sm px-space-sm font-code-sm text-code-sm text-secondary">08:42:04</td>
<td className="py-space-sm px-space-sm text-right">
<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded font-label-sm text-label-sm bg-surface-container text-on-surface font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span> Host Entry
                    </span>
</td>
</tr>
<tr className="hover:bg-surface-container-low/60 transition-colors">
<td className="py-space-sm px-space-sm flex items-center gap-2">
<div className="w-7 h-7 rounded-full bg-surface-container-high flex items-center justify-center font-bold text-xs text-on-surface">DK</div>
<div>
<div className="font-label-md text-label-md font-semibold text-on-surface">David Kim</div>
<div className="font-code-sm text-code-sm text-secondary">UID: 33:FA:90:E2</div>
</div>
</td>
<td className="py-space-sm px-space-sm text-on-surface">Network Engineer</td>
<td className="py-space-sm px-space-sm font-code-sm text-code-sm text-secondary">08:14:49</td>
<td className="py-space-sm px-space-sm text-right">
<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded font-label-sm text-label-sm bg-surface-container-high text-secondary">
<span className="w-1.5 h-1.5 rounded-full bg-outline"></span> Exited
                    </span>
</td>
</tr>
</tbody>
</table>
</div>
</div>
<div className="pt-space-md flex items-center justify-between text-label-sm font-label-sm text-secondary">
<span>Showing 4 of 28 badge events today</span>
<a className="font-semibold text-on-surface hover:underline flex items-center gap-1" href="#">
<span>View Full RFID Audit Log</span>
<span className="material-symbols-outlined text-sm">arrow_forward</span>
</a>
</div>
</div>
<div className="lg:col-span-6 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
<div>
<div className="flex items-center justify-between pb-space-md">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-xl text-on-surface">history_toggle_off</span>
<div>
<h3 className="font-headline-sm text-headline-sm text-on-surface">Node Activity & Telemetry Feed</h3>
<p className="font-label-sm text-label-sm text-secondary">ESP32 Firmware Engine v2.4.1 Event Stream</p>
</div>
</div>
<div className="flex items-center gap-1">
<span className="w-2 h-2 rounded-full bg-secondary-fixed animate-pulse"></span>
<span className="font-code-sm text-code-sm text-secondary">LIVE MQTT</span>
</div>
</div>
<div className="space-y-space-sm">
<div className="flex items-start gap-space-sm p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors">
<div className="p-1.5 rounded bg-surface-container-high text-on-surface mt-0.5">
<span className="material-symbols-outlined text-base">directions_walk</span>
</div>
<div className="flex-1 min-w-0">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md font-semibold text-on-surface">PIR Continuous Movement Detected</span>
<span className="font-code-sm text-code-sm text-secondary">14:31:58</span>
</div>
<p className="font-body-sm text-body-sm text-secondary truncate">GPIO 13 HIGH • Boardroom Center Sensor Array triggered. Keepalive reset.</p>
</div>
</div>
<div className="flex items-start gap-space-sm p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors">
<div className="p-1.5 rounded bg-secondary-container text-on-secondary-container mt-0.5">
<span className="material-symbols-outlined text-base">power</span>
</div>
<div className="flex-1 min-w-0">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md font-semibold text-on-surface">Relay 1 Circuit Energized</span>
<span className="font-code-sm text-code-sm text-secondary">14:15:00</span>
</div>
<p className="font-body-sm text-body-sm text-secondary truncate">SSR Output GPIO 16 closed • Lumens set to 85% by Preset 'Normal'.</p>
</div>
</div>
<div className="flex items-start gap-space-sm p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors">
<div className="p-1.5 rounded bg-surface-container-high text-on-surface mt-0.5">
<span className="material-symbols-outlined text-base">cell_tower</span>
</div>
<div className="flex-1 min-w-0">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md font-semibold text-on-surface">MQTT QoS 1 Telemetry Ack</span>
<span className="font-code-sm text-code-sm text-secondary">14:00:12</span>
</div>
<p className="font-body-sm text-body-sm text-secondary truncate">Topic: <code className="font-code-sm">bms/zone1/office101/metrics</code> • Payload 256 bytes.</p>
</div>
</div>
<div className="flex items-start gap-space-sm p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors">
<div className="p-1.5 rounded bg-surface-container-highest text-on-surface mt-0.5">
<span className="material-symbols-outlined text-base">thermostat</span>
</div>
<div className="flex-1 min-w-0">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md font-semibold text-on-surface">Climate Equilibrium Verified</span>
<span className="font-code-sm text-code-sm text-secondary">13:45:00</span>
</div>
<p className="font-body-sm text-body-sm text-secondary truncate">DHT22 stabilized at 21.8°C / 48% RH. Heating actuator in sleep state.</p>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
    </>
  );
}
