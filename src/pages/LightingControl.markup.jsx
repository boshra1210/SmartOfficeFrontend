// Auto-generated from Stitch design: lighting_control. Markup only - behaviour lives in LightingControl.jsx.
export default function LightingControlMarkup() {
  return (
    <>
<div className="flex flex-col w-full">
<div className="p-space-lg lg:p-space-xl flex flex-col gap-space-lg max-w-7xl mx-auto w-full">
{/* Top Breadcrumb & Live Network Stream Metadata */}
<div className="flex flex-wrap items-center justify-between gap-space-sm">
<div className="flex items-center gap-space-xs text-on-surface-variant font-code-sm text-code-sm">
<span className="material-symbols-outlined text-sm text-secondary">hub</span>
<span>MQTT Broker:</span>
<span className="font-semibold text-on-surface">mqtt.nexus-bms.internal:8883</span>
<span className="text-outline-variant">/</span>
<span className="text-on-tertiary-container font-semibold">building-a/relays/matrix</span>
</div>
<div className="flex items-center gap-space-sm bg-surface-container px-space-md py-1.5 rounded-full shadow-sm">
<span className="inline-block w-2 h-2 rounded-full bg-secondary-fixed animate-ping"></span>
<span className="font-code-sm text-code-sm text-on-surface font-medium">8 / 8 Solid-State Relays Synced</span>
<span className="text-outline-variant">|</span>
<span className="font-label-sm text-label-sm text-secondary">Heartbeat: 420ms</span>
</div>
</div>
{/* Master Global Controls Card (Bento Banner) */}
<div className="relative overflow-hidden rounded-xl bg-primary-container text-inverse-on-surface p-space-lg lg:p-space-xl shadow-xl">
{/* Background Ambient Glow & Blueprint Grid Visual */}
<div className="absolute inset-0 bg-gradient-to-r from-tertiary-container/80 via-primary-container to-surface-container-high/10 pointer-events-none"></div>
<div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-secondary-container/10 blur-3xl pointer-events-none"></div>
<div className="relative z-10 flex flex-col gap-space-lg">
<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
<div className="flex flex-col gap-space-xs max-w-2xl">
<div className="inline-flex items-center gap-space-xs text-on-primary-container font-code-sm text-code-sm uppercase tracking-wider">
<span className="material-symbols-outlined text-base text-secondary-fixed">precision_manufacturing</span>
<span>ESP32 Master Relay Orchestrator • Zone A</span>
</div>
<h1 className="font-headline-xl text-headline-xl text-surface-container-lowest leading-tight tracking-tight">
              Central Relay & Lighting Control Matrix
            </h1>
<p className="font-body-md text-body-md text-primary-fixed-dim">
              Control 8-channel relay modules connected to ESP32 microcontrollers across all zones with instant zero-cross switching.
            </p>
</div>
{/* Live Energy KPI Capsule */}
<div className="flex items-center gap-space-md bg-inverse-surface/80 p-space-md rounded-xl backdrop-blur-md border border-secondary/20 shadow-md">
<div className="w-12 h-12 rounded-lg bg-surface-container/10 flex items-center justify-center text-secondary-fixed">
<span className="material-symbols-outlined text-2xl">bolt</span>
</div>
<div className="flex flex-col">
<div className="flex items-baseline gap-space-xs">
<span className="font-headline-lg text-headline-lg text-surface-container-lowest font-bold" id="total-load-readout">1.42</span>
<span className="font-headline-sm text-headline-sm text-secondary-fixed">kW active</span>
</div>
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-sm text-secondary-fixed">trending_down</span>
<span className="font-label-sm text-label-sm text-primary-fixed">Estimated daily cost savings: 28.4%</span>
</div>
</div>
</div>
</div>
{/* Master Controls & Global Automation Selector Row */}
<div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-space-md pt-space-md border-t border-inverse-surface/50">
{/* Mode Switcher */}
<div className="flex flex-col sm:flex-row items-start sm:items-center gap-space-sm">
<span className="font-label-sm text-label-sm uppercase tracking-wider text-on-primary-container">Automation Scheme:</span>
<div className="inline-flex p-1 rounded-lg bg-inverse-surface shadow-inner gap-1">
<button className="px-space-md py-1.5 rounded-md font-label-md text-label-md font-semibold transition-all duration-150 bg-secondary text-surface-container-lowest shadow-sm flex items-center gap-1.5" id="btn-mode-pir" onClick={() => setGlobalMode('pir')}>
<span className="material-symbols-outlined text-sm">sensors</span>
<span>PIR Motion Driven</span>
</button>
<button className="px-space-md py-1.5 rounded-md font-label-md text-label-md font-medium text-inverse-on-surface/70 hover:text-surface-container-lowest transition-all duration-150 flex items-center gap-1.5" id="btn-mode-override" onClick={() => setGlobalMode('override')}>
<span className="material-symbols-outlined text-sm">tune</span>
<span>Admin Override</span>
</button>
<button className="px-space-md py-1.5 rounded-md font-label-md text-label-md font-medium text-inverse-on-surface/70 hover:text-surface-container-lowest transition-all duration-150 flex items-center gap-1.5" id="btn-mode-eco" onClick={() => setGlobalMode('eco')}>
<span className="material-symbols-outlined text-sm">eco</span>
<span>Scheduled Eco</span>
</button>
</div>
</div>
{/* Global Master Action Buttons */}
<div className="flex items-center gap-space-sm flex-wrap">
<button className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-space-xs px-space-lg py-2.5 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container transition-all shadow-md active:scale-95 font-label-md text-label-md font-semibold" onClick={() => triggerMasterLights(true)}>
<span className="material-symbols-outlined text-lg text-secondary">lightbulb</span>
<span>Turn ALL Lights ON</span>
</button>
<button className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-space-xs px-space-lg py-2.5 rounded-lg bg-error text-on-error hover:bg-error/90 transition-all shadow-md active:scale-95 font-label-md text-label-md font-semibold" onClick={() => openShutdownModal()}>
<span className="material-symbols-outlined text-lg">power_settings_new</span>
<span>Turn ALL Lights OFF</span>
</button>
</div>
</div>
</div>
</div>
{/* Live Architecture Visual Mini-Stripe */}
<div className="grid grid-cols-2 md:grid-cols-4 gap-space-md">
<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex items-center gap-space-md">
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary-container">
<span className="material-symbols-outlined">memory</span>
</div>
<div className="flex flex-col min-w-0">
<span className="font-label-sm text-label-sm text-secondary truncate">ESP32 Firmware</span>
<span className="font-code-sm text-code-sm font-bold text-on-surface">v2.4.1-rc</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex items-center gap-space-md">
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
<span className="material-symbols-outlined">electric_meter</span>
</div>
<div className="flex flex-col min-w-0">
<span className="font-label-sm text-label-sm text-secondary truncate">Total Zone Power</span>
<span className="font-code-sm text-code-sm font-bold text-on-surface">1,420 W / 2,400 W Max</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex items-center gap-space-md">
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-on-tertiary-container">
<span className="material-symbols-outlined">speed</span>
</div>
<div className="flex flex-col min-w-0">
<span className="font-label-sm text-label-sm text-secondary truncate">Relay Cycle Count</span>
<span className="font-code-sm text-code-sm font-bold text-on-surface">1,482 ops (Healthy)</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex items-center gap-space-md">
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary-fixed-variant">
<span className="material-symbols-outlined">motion_photos_on</span>
</div>
<div className="flex flex-col min-w-0">
<span className="font-label-sm text-label-sm text-secondary truncate">Active Motion Nodes</span>
<span className="font-code-sm text-code-sm font-bold text-on-surface">6 of 8 Detecting</span>
</div>
</div>
</div>
{/* Section Heading */}
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm pt-space-xs">
<div>
<h2 className="font-headline-md text-headline-md text-on-surface">Individual Relay Node Matrix</h2>
<p className="font-body-sm text-body-sm text-secondary">Individual channel addressing over MQTT via bidirectional optocoupled switches</p>
</div>
<div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm bg-surface-container-low px-space-md py-1 rounded-lg">
<span className="w-2 h-2 rounded-full bg-secondary-container"></span>
<span>Auto-refreshing 1s live telemetry</span>
</div>
</div>
{/* 8 Office Relay Control Grid */}
<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-space-md" id="relays-grid">
{/* Card 1: Office 101 */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-space-md group" data-channel="1" data-office="101" data-power="180" id="card-office-101">
<div className="flex flex-col gap-space-sm">
<div className="flex items-start justify-between gap-space-xs">
<div className="flex flex-col min-w-0">
<span className="font-label-sm text-label-sm font-semibold uppercase tracking-wider text-secondary">Relay Ch. 1 • GPIO 26</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface truncate">Office 101 - Exec Boardroom</h3>
</div>
<span className="badge-status inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-label-sm text-label-sm font-semibold bg-surface-container-high text-on-surface">
<span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-container animate-pulse"></span>
<span>LIGHTS ON</span>
</span>
</div>
{/* Dynamic Interactive Switch UI */}
<div className="flex items-center justify-between p-space-sm bg-surface-container-low rounded-lg mt-space-xs">
<div className="flex flex-col">
<span className="font-code-sm text-code-sm text-secondary">Load Draw</span>
<span className="power-readout font-headline-sm text-headline-sm font-bold text-on-surface">180W LED Panel</span>
</div>
<button aria-checked="true" className="relay-toggle-btn relative inline-flex h-8 w-16 items-center rounded-full transition-colors duration-200 focus:outline-none bg-primary-container shadow-inner" onClick={() => toggleRelay(101)} role="switch">
<span className="toggle-knob inline-block h-6 w-6 transform rounded-full bg-surface-container-lowest transition-transform duration-200 translate-x-9 shadow-md flex items-center justify-center">
<span className="material-symbols-outlined text-xs text-on-tertiary-container">light_mode</span>
</span>
</button>
</div>
{/* Metadata & Trigger Detail */}
<div className="flex flex-col gap-1 text-on-surface-variant font-body-sm text-body-sm pt-space-xs">
<div className="flex items-center justify-between">
<span className="text-secondary font-label-sm text-label-sm">Control Mode:</span>
<button className="mode-badge font-label-sm text-label-sm font-medium px-2 py-0.5 rounded bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors" onClick={() => cycleMode(101)}>
                Automatic (PIR Sensor)
              </button>
</div>
<div className="flex items-center justify-between text-secondary">
<span className="font-label-sm text-label-sm">Last Event:</span>
<span className="last-action-text font-code-sm text-code-sm">PIR Motion • 14m ago</span>
</div>
</div>
</div>
{/* Presets Row */}
<div className="flex items-center gap-1 pt-space-sm border-t border-surface-container">
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm font-semibold transition-colors" onClick={() => applyPreset(101, 'Normal', 180)}>Normal</button>
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container-low hover:bg-surface-container text-secondary font-label-sm text-label-sm transition-colors" onClick={() => applyPreset(101, 'Presentation', 60)}>Present</button>
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container-low hover:bg-surface-container text-secondary font-label-sm text-label-sm transition-colors" onClick={() => applyPreset(101, 'Night Guard', 20)}>Night</button>
</div>
</div>
{/* Card 2: Office 102 */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-space-md group" data-channel="2" data-office="102" data-power="140" id="card-office-102">
<div className="flex flex-col gap-space-sm">
<div className="flex items-start justify-between gap-space-xs">
<div className="flex flex-col min-w-0">
<span className="font-label-sm text-label-sm font-semibold uppercase tracking-wider text-secondary">Relay Ch. 2 • GPIO 27</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface truncate">Office 102 - Design Studio</h3>
</div>
<span className="badge-status inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-label-sm text-label-sm font-semibold bg-surface-container-high text-on-surface">
<span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-container animate-pulse"></span>
<span>LIGHTS ON</span>
</span>
</div>
<div className="flex items-center justify-between p-space-sm bg-surface-container-low rounded-lg mt-space-xs">
<div className="flex flex-col">
<span className="font-code-sm text-code-sm text-secondary">Load Draw</span>
<span className="power-readout font-headline-sm text-headline-sm font-bold text-on-surface">140W CRI95</span>
</div>
<button aria-checked="true" className="relay-toggle-btn relative inline-flex h-8 w-16 items-center rounded-full transition-colors duration-200 focus:outline-none bg-primary-container shadow-inner" onClick={() => toggleRelay(102)} role="switch">
<span className="toggle-knob inline-block h-6 w-6 transform rounded-full bg-surface-container-lowest transition-transform duration-200 translate-x-9 shadow-md flex items-center justify-center">
<span className="material-symbols-outlined text-xs text-on-tertiary-container">light_mode</span>
</span>
</button>
</div>
<div className="flex flex-col gap-1 text-on-surface-variant font-body-sm text-body-sm pt-space-xs">
<div className="flex items-center justify-between">
<span className="text-secondary font-label-sm text-label-sm">Control Mode:</span>
<button className="mode-badge font-label-sm text-label-sm font-medium px-2 py-0.5 rounded bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors" onClick={() => cycleMode(102)}>
                Automatic (PIR Sensor)
              </button>
</div>
<div className="flex items-center justify-between text-secondary">
<span className="font-label-sm text-label-sm">Last Event:</span>
<span className="last-action-text font-code-sm text-code-sm">PIR Motion • 4m ago</span>
</div>
</div>
</div>
<div className="flex items-center gap-1 pt-space-sm border-t border-surface-container">
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm font-semibold transition-colors" onClick={() => applyPreset(102, 'Normal', 140)}>Normal</button>
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container-low hover:bg-surface-container text-secondary font-label-sm text-label-sm transition-colors" onClick={() => applyPreset(102, 'Presentation', 50)}>Present</button>
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container-low hover:bg-surface-container text-secondary font-label-sm text-label-sm transition-colors" onClick={() => applyPreset(102, 'Night Guard', 15)}>Night</button>
</div>
</div>
{/* Card 3: Office 103 */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-space-md group" data-channel="3" data-office="103" data-power="210" id="card-office-103">
<div className="flex flex-col gap-space-sm">
<div className="flex items-start justify-between gap-space-xs">
<div className="flex flex-col min-w-0">
<span className="font-label-sm text-label-sm font-semibold uppercase tracking-wider text-secondary">Relay Ch. 3 • GPIO 25</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface truncate">Office 103 - Dev Open Space</h3>
</div>
<span className="badge-status inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-label-sm text-label-sm font-semibold bg-surface-container-high text-on-surface">
<span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-container animate-pulse"></span>
<span>LIGHTS ON</span>
</span>
</div>
<div className="flex items-center justify-between p-space-sm bg-surface-container-low rounded-lg mt-space-xs">
<div className="flex flex-col">
<span className="font-code-sm text-code-sm text-secondary">Load Draw</span>
<span className="power-readout font-headline-sm text-headline-sm font-bold text-on-surface">210W LED Strip</span>
</div>
<button aria-checked="true" className="relay-toggle-btn relative inline-flex h-8 w-16 items-center rounded-full transition-colors duration-200 focus:outline-none bg-primary-container shadow-inner" onClick={() => toggleRelay(103)} role="switch">
<span className="toggle-knob inline-block h-6 w-6 transform rounded-full bg-surface-container-lowest transition-transform duration-200 translate-x-9 shadow-md flex items-center justify-center">
<span className="material-symbols-outlined text-xs text-on-tertiary-container">light_mode</span>
</span>
</button>
</div>
<div className="flex flex-col gap-1 text-on-surface-variant font-body-sm text-body-sm pt-space-xs">
<div className="flex items-center justify-between">
<span className="text-secondary font-label-sm text-label-sm">Control Mode:</span>
<button className="mode-badge font-label-sm text-label-sm font-medium px-2 py-0.5 rounded bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors" onClick={() => cycleMode(103)}>
                Manual Override
              </button>
</div>
<div className="flex items-center justify-between text-secondary">
<span className="font-label-sm text-label-sm">Last Event:</span>
<span className="last-action-text font-code-sm text-code-sm">Admin Override • 2h ago</span>
</div>
</div>
</div>
<div className="flex items-center gap-1 pt-space-sm border-t border-surface-container">
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm font-semibold transition-colors" onClick={() => applyPreset(103, 'Normal', 210)}>Normal</button>
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container-low hover:bg-surface-container text-secondary font-label-sm text-label-sm transition-colors" onClick={() => applyPreset(103, 'Presentation', 80)}>Present</button>
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container-low hover:bg-surface-container text-secondary font-label-sm text-label-sm transition-colors" onClick={() => applyPreset(103, 'Night Guard', 25)}>Night</button>
</div>
</div>
{/* Card 4: Office 104 (Currently OFF in standby) */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-space-md group opacity-90" data-channel="4" data-office="104" data-power="0" id="card-office-104">
<div className="flex flex-col gap-space-sm">
<div className="flex items-start justify-between gap-space-xs">
<div className="flex flex-col min-w-0">
<span className="font-label-sm text-label-sm font-semibold uppercase tracking-wider text-secondary">Relay Ch. 4 • GPIO 33</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface truncate">Office 104 - Focus Pod Alpha</h3>
</div>
<span className="badge-status inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-label-sm text-label-sm font-semibold bg-surface-container text-secondary">
<span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
<span>STANDBY OFF</span>
</span>
</div>
<div className="flex items-center justify-between p-space-sm bg-surface-container-low rounded-lg mt-space-xs">
<div className="flex flex-col">
<span className="font-code-sm text-code-sm text-secondary">Load Draw</span>
<span className="power-readout font-headline-sm text-headline-sm font-bold text-secondary">0W Standby</span>
</div>
<button aria-checked="false" className="relay-toggle-btn relative inline-flex h-8 w-16 items-center rounded-full transition-colors duration-200 focus:outline-none bg-surface-container-highest" onClick={() => toggleRelay(104)} role="switch">
<span className="toggle-knob inline-block h-6 w-6 transform rounded-full bg-surface-container-lowest transition-transform duration-200 translate-x-1 shadow-md flex items-center justify-center">
<span className="material-symbols-outlined text-xs text-outline">power_settings_new</span>
</span>
</button>
</div>
<div className="flex flex-col gap-1 text-on-surface-variant font-body-sm text-body-sm pt-space-xs">
<div className="flex items-center justify-between">
<span className="text-secondary font-label-sm text-label-sm">Control Mode:</span>
<button className="mode-badge font-label-sm text-label-sm font-medium px-2 py-0.5 rounded bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors" onClick={() => cycleMode(104)}>
                Automatic (PIR Sensor)
              </button>
</div>
<div className="flex items-center justify-between text-secondary">
<span className="font-label-sm text-label-sm">Last Event:</span>
<span className="last-action-text font-code-sm text-code-sm">PIR Inactivity • 32m ago</span>
</div>
</div>
</div>
<div className="flex items-center gap-1 pt-space-sm border-t border-surface-container">
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container-low hover:bg-surface-container text-secondary font-label-sm text-label-sm transition-colors" onClick={() => applyPreset(104, 'Normal', 95)}>Normal</button>
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container-low hover:bg-surface-container text-secondary font-label-sm text-label-sm transition-colors" onClick={() => applyPreset(104, 'Presentation', 30)}>Present</button>
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container-low hover:bg-surface-container text-secondary font-label-sm text-label-sm transition-colors" onClick={() => applyPreset(104, 'Night Guard', 10)}>Night</button>
</div>
</div>
{/* Card 5: Office 105 */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-space-md group" data-channel="5" data-office="105" data-power="195" id="card-office-105">
<div className="flex flex-col gap-space-sm">
<div className="flex items-start justify-between gap-space-xs">
<div className="flex flex-col min-w-0">
<span className="font-label-sm text-label-sm font-semibold uppercase tracking-wider text-secondary">Relay Ch. 5 • GPIO 32</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface truncate">Office 105 - Finance Lab</h3>
</div>
<span className="badge-status inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-label-sm text-label-sm font-semibold bg-surface-container-high text-on-surface">
<span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-container animate-pulse"></span>
<span>LIGHTS ON</span>
</span>
</div>
<div className="flex items-center justify-between p-space-sm bg-surface-container-low rounded-lg mt-space-xs">
<div className="flex flex-col">
<span className="font-code-sm text-code-sm text-secondary">Load Draw</span>
<span className="power-readout font-headline-sm text-headline-sm font-bold text-on-surface">195W Troffer</span>
</div>
<button aria-checked="true" className="relay-toggle-btn relative inline-flex h-8 w-16 items-center rounded-full transition-colors duration-200 focus:outline-none bg-primary-container shadow-inner" onClick={() => toggleRelay(105)} role="switch">
<span className="toggle-knob inline-block h-6 w-6 transform rounded-full bg-surface-container-lowest transition-transform duration-200 translate-x-9 shadow-md flex items-center justify-center">
<span className="material-symbols-outlined text-xs text-on-tertiary-container">light_mode</span>
</span>
</button>
</div>
<div className="flex flex-col gap-1 text-on-surface-variant font-body-sm text-body-sm pt-space-xs">
<div className="flex items-center justify-between">
<span className="text-secondary font-label-sm text-label-sm">Control Mode:</span>
<button className="mode-badge font-label-sm text-label-sm font-medium px-2 py-0.5 rounded bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors" onClick={() => cycleMode(105)}>
                Automatic (PIR Sensor)
              </button>
</div>
<div className="flex items-center justify-between text-secondary">
<span className="font-label-sm text-label-sm">Last Event:</span>
<span className="last-action-text font-code-sm text-code-sm">PIR Motion • 8m ago</span>
</div>
</div>
</div>
<div className="flex items-center gap-1 pt-space-sm border-t border-surface-container">
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm font-semibold transition-colors" onClick={() => applyPreset(105, 'Normal', 195)}>Normal</button>
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container-low hover:bg-surface-container text-secondary font-label-sm text-label-sm transition-colors" onClick={() => applyPreset(105, 'Presentation', 65)}>Present</button>
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container-low hover:bg-surface-container text-secondary font-label-sm text-label-sm transition-colors" onClick={() => applyPreset(105, 'Night Guard', 20)}>Night</button>
</div>
</div>
{/* Card 6: Office 106 */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-space-md group" data-channel="6" data-office="106" data-power="280" id="card-office-106">
<div className="flex flex-col gap-space-sm">
<div className="flex items-start justify-between gap-space-xs">
<div className="flex flex-col min-w-0">
<span className="font-label-sm text-label-sm font-semibold uppercase tracking-wider text-secondary">Relay Ch. 6 • GPIO 14</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface truncate">Office 106 - Town Hall Area</h3>
</div>
<span className="badge-status inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-label-sm text-label-sm font-semibold bg-surface-container-high text-on-surface">
<span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-container animate-pulse"></span>
<span>LIGHTS ON</span>
</span>
</div>
<div className="flex items-center justify-between p-space-sm bg-surface-container-low rounded-lg mt-space-xs">
<div className="flex flex-col">
<span className="font-code-sm text-code-sm text-secondary">Load Draw</span>
<span className="power-readout font-headline-sm text-headline-sm font-bold text-on-surface">280W High Bay</span>
</div>
<button aria-checked="true" className="relay-toggle-btn relative inline-flex h-8 w-16 items-center rounded-full transition-colors duration-200 focus:outline-none bg-primary-container shadow-inner" onClick={() => toggleRelay(106)} role="switch">
<span className="toggle-knob inline-block h-6 w-6 transform rounded-full bg-surface-container-lowest transition-transform duration-200 translate-x-9 shadow-md flex items-center justify-center">
<span className="material-symbols-outlined text-xs text-on-tertiary-container">light_mode</span>
</span>
</button>
</div>
<div className="flex flex-col gap-1 text-on-surface-variant font-body-sm text-body-sm pt-space-xs">
<div className="flex items-center justify-between">
<span className="text-secondary font-label-sm text-label-sm">Control Mode:</span>
<button className="mode-badge font-label-sm text-label-sm font-medium px-2 py-0.5 rounded bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors" onClick={() => cycleMode(106)}>
                Manual Override
              </button>
</div>
<div className="flex items-center justify-between text-secondary">
<span className="font-label-sm text-label-sm">Last Event:</span>
<span className="last-action-text font-code-sm text-code-sm">Admin Override • 1h ago</span>
</div>
</div>
</div>
<div className="flex items-center gap-1 pt-space-sm border-t border-surface-container">
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm font-semibold transition-colors" onClick={() => applyPreset(106, 'Normal', 280)}>Normal</button>
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container-low hover:bg-surface-container text-secondary font-label-sm text-label-sm transition-colors" onClick={() => applyPreset(106, 'Presentation', 110)}>Present</button>
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container-low hover:bg-surface-container text-secondary font-label-sm text-label-sm transition-colors" onClick={() => applyPreset(106, 'Night Guard', 35)}>Night</button>
</div>
</div>
{/* Card 7: Office 107 */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-space-md group" data-channel="7" data-office="107" data-power="215" id="card-office-107">
<div className="flex flex-col gap-space-sm">
<div className="flex items-start justify-between gap-space-xs">
<div className="flex flex-col min-w-0">
<span className="font-label-sm text-label-sm font-semibold uppercase tracking-wider text-secondary">Relay Ch. 7 • GPIO 12</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface truncate">Office 107 - Hardware Workshop</h3>
</div>
<span className="badge-status inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-label-sm text-label-sm font-semibold bg-surface-container-high text-on-surface">
<span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-container animate-pulse"></span>
<span>LIGHTS ON</span>
</span>
</div>
<div className="flex items-center justify-between p-space-sm bg-surface-container-low rounded-lg mt-space-xs">
<div className="flex flex-col">
<span className="font-code-sm text-code-sm text-secondary">Load Draw</span>
<span className="power-readout font-headline-sm text-headline-sm font-bold text-on-surface">215W LED Tubes</span>
</div>
<button aria-checked="true" className="relay-toggle-btn relative inline-flex h-8 w-16 items-center rounded-full transition-colors duration-200 focus:outline-none bg-primary-container shadow-inner" onClick={() => toggleRelay(107)} role="switch">
<span className="toggle-knob inline-block h-6 w-6 transform rounded-full bg-surface-container-lowest transition-transform duration-200 translate-x-9 shadow-md flex items-center justify-center">
<span className="material-symbols-outlined text-xs text-on-tertiary-container">light_mode</span>
</span>
</button>
</div>
<div className="flex flex-col gap-1 text-on-surface-variant font-body-sm text-body-sm pt-space-xs">
<div className="flex items-center justify-between">
<span className="text-secondary font-label-sm text-label-sm">Control Mode:</span>
<button className="mode-badge font-label-sm text-label-sm font-medium px-2 py-0.5 rounded bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors" onClick={() => cycleMode(107)}>
                Automatic (PIR Sensor)
              </button>
</div>
<div className="flex items-center justify-between text-secondary">
<span className="font-label-sm text-label-sm">Last Event:</span>
<span className="last-action-text font-code-sm text-code-sm">PIR Motion • Just now</span>
</div>
</div>
</div>
<div className="flex items-center gap-1 pt-space-sm border-t border-surface-container">
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm font-semibold transition-colors" onClick={() => applyPreset(107, 'Normal', 215)}>Normal</button>
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container-low hover:bg-surface-container text-secondary font-label-sm text-label-sm transition-colors" onClick={() => applyPreset(107, 'Presentation', 75)}>Present</button>
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container-low hover:bg-surface-container text-secondary font-label-sm text-label-sm transition-colors" onClick={() => applyPreset(107, 'Night Guard', 25)}>Night</button>
</div>
</div>
{/* Card 8: Office 108 */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-space-md group" data-channel="8" data-office="108" data-power="200" id="card-office-108">
<div className="flex flex-col gap-space-sm">
<div className="flex items-start justify-between gap-space-xs">
<div className="flex flex-col min-w-0">
<span className="font-label-sm text-label-sm font-semibold uppercase tracking-wider text-secondary">Relay Ch. 8 • GPIO 13</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface truncate">Office 108 - Client Lounge</h3>
</div>
<span className="badge-status inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-label-sm text-label-sm font-semibold bg-surface-container-high text-on-surface">
<span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-container animate-pulse"></span>
<span>LIGHTS ON</span>
</span>
</div>
<div className="flex items-center justify-between p-space-sm bg-surface-container-low rounded-lg mt-space-xs">
<div className="flex flex-col">
<span className="font-code-sm text-code-sm text-secondary">Load Draw</span>
<span className="power-readout font-headline-sm text-headline-sm font-bold text-on-surface">200W Dimmable</span>
</div>
<button aria-checked="true" className="relay-toggle-btn relative inline-flex h-8 w-16 items-center rounded-full transition-colors duration-200 focus:outline-none bg-primary-container shadow-inner" onClick={() => toggleRelay(108)} role="switch">
<span className="toggle-knob inline-block h-6 w-6 transform rounded-full bg-surface-container-lowest transition-transform duration-200 translate-x-9 shadow-md flex items-center justify-center">
<span className="material-symbols-outlined text-xs text-on-tertiary-container">light_mode</span>
</span>
</button>
</div>
<div className="flex flex-col gap-1 text-on-surface-variant font-body-sm text-body-sm pt-space-xs">
<div className="flex items-center justify-between">
<span className="text-secondary font-label-sm text-label-sm">Control Mode:</span>
<button className="mode-badge font-label-sm text-label-sm font-medium px-2 py-0.5 rounded bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors" onClick={() => cycleMode(108)}>
                Automatic (PIR Sensor)
              </button>
</div>
<div className="flex items-center justify-between text-secondary">
<span className="font-label-sm text-label-sm">Last Event:</span>
<span className="last-action-text font-code-sm text-code-sm">PIR Motion • 19m ago</span>
</div>
</div>
</div>
<div className="flex items-center gap-1 pt-space-sm border-t border-surface-container">
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm font-semibold transition-colors" onClick={() => applyPreset(108, 'Normal', 200)}>Normal</button>
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container-low hover:bg-surface-container text-secondary font-label-sm text-label-sm transition-colors" onClick={() => applyPreset(108, 'Presentation', 70)}>Present</button>
<button className="flex-1 py-1 px-1.5 text-center rounded bg-surface-container-low hover:bg-surface-container text-secondary font-label-sm text-label-sm transition-colors" onClick={() => applyPreset(108, 'Night Guard', 20)}>Night</button>
</div>
</div>
</div>
{/* Hardware Wiring Reference Panel (Modern Technical Strip) */}
<div className="rounded-xl bg-surface-container-low p-space-md lg:p-space-lg flex flex-col md:flex-row items-center justify-between gap-space-md">
<div className="flex items-center gap-space-md">
<div className="w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center text-primary-container shrink-0">
<span className="material-symbols-outlined text-2xl">cable</span>
</div>
<div className="flex flex-col">
<span className="font-headline-sm text-headline-sm text-on-surface">ESP32 • 8-Channel Relay Module (Optocoupled Low-Trigger)</span>
<span className="font-body-sm text-body-sm text-secondary">VCC: 5V external rail • Logic: 3.3V GPIO protected • Active LOW triggers with inductive surge protection flyback diodes</span>
</div>
</div>
<div className="flex items-center gap-space-sm shrink-0">


</div>
</div>
</div>
{/* Master Shutdown Confirmation Modal Prompt Mockup */}
<div className="fixed inset-0 z-50 flex items-center justify-center p-space-md bg-on-surface/50 backdrop-blur-sm hidden" id="shutdown-modal">
<div className="bg-surface-container-lowest max-w-md w-full rounded-xl p-space-lg shadow-2xl flex flex-col gap-space-md animate-in fade-in zoom-in-95 duration-150">
<div className="flex items-center gap-space-sm text-error">
<div className="w-10 h-10 rounded-full bg-error-container flex items-center justify-center">
<span className="material-symbols-outlined text-error">warning</span>
</div>
<div className="flex flex-col">
<h3 className="font-headline-sm text-headline-sm text-on-surface">Confirm Global Lighting Shutdown</h3>
<span className="font-label-sm text-label-sm text-secondary">Command: MQTT topic building-a/relays/all/set [0]</span>
</div>
</div>
<p className="font-body-md text-body-md text-on-surface-variant">
        Confirm global lighting shutdown for <strong>all 8 office rooms</strong>? Occupied zones will have their relays disengaged immediately until next motion detection event or admin override.
      </p>
<div className="flex items-center justify-end gap-space-sm pt-space-xs">
<button className="px-space-md py-2 rounded bg-surface-container text-on-surface hover:bg-surface-container-high font-label-md text-label-md font-medium transition-colors" onClick={() => closeShutdownModal()}>
          Cancel
        </button>
<button className="px-space-md py-2 rounded bg-error text-on-error hover:bg-error/90 font-label-md text-label-md font-semibold transition-colors flex items-center gap-1 shadow-md" onClick={() => confirmGlobalShutdown()}>
<span className="material-symbols-outlined text-base">power_settings_new</span>
<span>Shutdown All 8 Relays</span>
</button>
</div>
</div>
</div>
{/* Interactive Feedback Toast Indicator */}
<div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none transition-all duration-300" id="toast-container">
{/* Initial Default Toast Mockup */}
<div className="pointer-events-auto bg-primary-container text-inverse-on-surface px-space-md py-space-sm rounded-lg shadow-xl flex items-center gap-space-sm max-w-md border border-secondary/30 transition-all duration-300" id="mqtt-ack-toast">
<span className="material-symbols-outlined text-secondary-fixed text-xl shrink-0">check_circle</span>
<div className="flex flex-col min-w-0">
<span className="font-code-sm text-code-sm font-semibold text-surface-container-lowest">MQTT Message Acknowledged</span>
<span className="font-code-sm text-code-sm text-primary-fixed-dim truncate">Relay command sent via MQTT topic office/101/light/set → Confirmed ACK in 18ms</span>
</div>
<button className="text-on-primary-container hover:text-surface-container-lowest p-1" onClick={() => dismissToast('mqtt-ack-toast')}>
<span className="material-symbols-outlined text-sm">close</span>
</button>
</div>
</div>
</div>
    </>
  );
}
