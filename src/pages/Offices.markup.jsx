// Auto-generated from Stitch design: office_management. Markup only - behaviour lives in Offices.jsx.
export default function OfficesMarkup() {
  return (
    <>
<div className="flex flex-col w-full p-space-lg gap-space-lg">
<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
<div className="flex flex-col gap-space-xs">
<div className="flex items-center gap-space-sm">
<span className="px-space-xs py-0.5 rounded bg-surface-container-highest text-on-primary-fixed font-code-sm text-code-sm tracking-wider uppercase">BMS Node Mesh</span>
<span className="text-secondary font-label-sm text-label-sm">MQTT v3.1.1 Broker Connected</span>
</div>
<h1 className="font-headline-lg text-headline-lg text-on-surface">Office Directory & Hardware Nodes</h1>
<p className="font-body-md text-body-md text-secondary">Manage room allocations, ESP32 controller assignments, and environmental thresholds.</p>
</div>
<div className="flex items-center gap-space-sm">

<button className="px-space-md py-2 bg-primary text-on-primary font-label-md text-label-md rounded shadow-md hover:bg-primary-container transition-colors flex items-center gap-space-xs" onClick={() => openRegisterModal()} type="button">
<span className="material-symbols-outlined text-base">add</span>
<span>Register New Office</span>
</button>
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-space-md">
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col justify-between">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">Total Registered</span>
<span className="p-1.5 rounded bg-surface-container text-on-surface">
<span className="material-symbols-outlined text-lg">meeting_room</span>
</span>
</div>
<div className="mt-space-sm flex items-baseline gap-space-sm">
<span className="font-headline-xl text-headline-xl text-on-surface tabular-nums">8</span>
<span className="font-label-sm text-label-sm text-secondary">Active Zones</span>
</div>
<div className="mt-space-xs flex items-center gap-space-xs font-body-sm text-body-sm text-secondary">
<span className="material-symbols-outlined text-sm text-on-tertiary-container">check_circle</span>
<span>100% floor plan capacity mapped</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col justify-between">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">Assigned Employees</span>
<span className="p-1.5 rounded bg-surface-container text-on-surface">
<span className="material-symbols-outlined text-lg">groups</span>
</span>
</div>
<div className="mt-space-sm flex items-baseline gap-space-sm">
<span className="font-headline-xl text-headline-xl text-on-surface tabular-nums">18</span>
<span className="font-label-sm text-label-sm text-secondary">Keycard Badges</span>
</div>
<div className="mt-space-xs flex items-center gap-space-xs font-body-sm text-body-sm text-secondary">
<span className="w-2 h-2 rounded-full bg-secondary-fixed-variant"></span>
<span>11 Currently verified on-site</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col justify-between">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">ESP32 Controllers</span>
<span className="p-1.5 rounded bg-surface-container text-on-surface">
<span className="material-symbols-outlined text-lg">memory</span>
</span>
</div>
<div className="mt-space-sm flex items-baseline gap-space-sm">
<span className="font-headline-xl text-headline-xl text-on-surface tabular-nums">8/8</span>
<span className="font-label-sm text-label-sm text-on-tertiary-container">Online</span>
</div>

</div>
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col justify-between">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">Eco-Efficiency Score</span>
<span className="p-1.5 rounded bg-surface-container text-on-surface">
<span className="material-symbols-outlined text-lg">eco</span>
</span>
</div>
<div className="mt-space-sm flex items-baseline gap-space-sm">
<span className="font-headline-xl text-headline-xl text-on-surface tabular-nums">94%</span>
<span className="font-label-sm text-label-sm text-on-tertiary-container font-semibold">+2.1% w/w</span>
</div>
<div className="w-full bg-surface-container-high h-1.5 rounded-full mt-space-xs overflow-hidden">
<div className="bg-on-tertiary-container h-full w-[94%] rounded-full"></div>
</div>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col gap-space-md">
<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-sm">
<div className="relative flex-1 min-w-[280px]">
<span className="material-symbols-outlined absolute left-3 top-2 text-lg text-outline">search</span>
<input className="w-full h-9 pl-9 pr-3 text-body-sm font-body-sm bg-surface-container-low rounded text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest shadow-sm" id="officeSearch" placeholder="Search by office name, room ID, or employee..." type="text" />
</div>
<div className="flex flex-wrap items-center gap-space-xs">
<div className="flex items-center bg-surface-container-low rounded p-0.5">
<label className="px-space-xs text-secondary font-label-sm text-label-sm">Occupancy:</label>
<select className="h-8 bg-transparent text-on-surface font-label-sm text-label-sm px-space-xs rounded focus:outline-none" id="filterOccupancy">
<option value="ALL">All Status</option>
<option value="OCCUPIED">Occupied</option>
<option value="VACANT">Vacant</option>
</select>
</div>
<div className="flex items-center bg-surface-container-low rounded p-0.5">
<label className="px-space-xs text-secondary font-label-sm text-label-sm">Lighting:</label>
<select className="h-8 bg-transparent text-on-surface font-label-sm text-label-sm px-space-xs rounded focus:outline-none" id="filterLighting">
<option value="ALL">All Lights</option>
<option value="ON">Lights ON</option>
<option value="OFF">Lights OFF</option>
</select>
</div>
<div className="flex items-center bg-surface-container-low rounded p-0.5">
<label className="px-space-xs text-secondary font-label-sm text-label-sm">Floor:</label>
<select className="h-8 bg-transparent text-on-surface font-label-sm text-label-sm px-space-xs rounded focus:outline-none" id="filterFloor">
<option value="ALL">All Floors</option>
<option value="Floor 1">Floor 1</option>
<option value="Floor 2">Floor 2</option>
</select>
</div>
<div className="flex items-center bg-surface-container-low p-0.5 rounded ml-auto">
<button className="px-2 py-1 bg-surface-container-lowest rounded text-on-surface shadow-sm" id="viewTableBtn" onClick={() => toggleView('table')} type="button">
<span className="material-symbols-outlined text-base leading-none">table_rows</span>
</button>
<button className="px-2 py-1 text-secondary hover:text-on-surface rounded" id="viewCardBtn" onClick={() => toggleView('card')} type="button">
<span className="material-symbols-outlined text-base leading-none">grid_view</span>
</button>
</div>
</div>
</div>
<div className="flex items-center justify-between px-space-sm py-space-xs bg-surface-container-low rounded text-secondary font-body-sm text-body-sm">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-sm text-secondary">info</span>
<span>Showing <strong className="text-on-surface" id="visibleCount">8</strong> of 8 registered offices</span>
</div>
<span className="font-code-sm text-code-sm text-secondary hidden md:inline">DHT22 Polling: 2000ms • Relays: Omron G5LE-1</span>
</div>
<div className="overflow-x-auto" id="tableView">
<table className="w-full text-left border-collapse">
<thead>
<tr className="bg-surface-container-low text-secondary font-label-sm text-label-sm uppercase tracking-wider">
<th className="py-space-sm px-space-md">Office ID</th>
<th className="py-space-sm px-space-md">Room & Floor</th>
<th className="py-space-sm px-space-md">Assigned Person</th>
<th className="py-space-sm px-space-md">Node / Telemetry IP</th>
<th className="py-space-sm px-space-md">Live Temp</th>
<th className="py-space-sm px-space-md">Occupancy</th>
<th className="py-space-sm px-space-md">Light Relay</th>
<th className="py-space-sm px-space-md">Heartbeat</th>
<th className="py-space-sm px-space-md text-right">Actions</th>
</tr>
</thead>
<tbody className="divide-y divide-surface-container-high font-body-sm text-body-sm" id="officeTableBody">
<tr className="office-row hover:bg-surface-container-low/60 transition-colors" data-floor="Floor 1" data-id="OFF-101" data-lighting="ON" data-name="Executive Suite 1" data-occupancy="OCCUPIED" data-person="Elena Rostova">
<td className="py-space-sm px-space-md font-code-sm text-code-sm font-semibold text-on-surface">#OFF-101</td>
<td className="py-space-sm px-space-md">
<div className="font-semibold text-on-surface">Executive Suite 1</div>
<div className="text-secondary text-body-sm">Floor 1 • Wing A</div>
</td>
<td className="py-space-sm px-space-md">
<div className="flex items-center gap-space-xs">
<span className="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm flex items-center justify-center font-bold">ER</span>
<span className="text-on-surface font-medium">Elena Rostova</span>
</div>
</td>
<td className="py-space-sm px-space-md">
<div className="font-code-sm text-code-sm text-on-surface font-medium">ESP32-Node-01</div>
<div className="font-code-sm text-code-sm text-secondary">192.168.1.101 • 24:6F:28:1A:01</div>
</td>
<td className="py-space-sm px-space-md">
<div className="inline-flex items-center gap-space-xs px-2 py-0.5 rounded bg-surface-container font-code-sm text-code-sm text-on-surface">
<span className="material-symbols-outlined text-sm text-on-tertiary-container">thermostat</span>
<span className="font-bold tabular-nums">22.4°C</span>
</div>
</td>
<td className="py-space-sm px-space-md">
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-container-highest text-on-surface font-label-sm text-label-sm">
<span className="w-2 h-2 rounded-full bg-secondary-fixed-variant"></span>
                Occupied
              </span>
</td>
<td className="py-space-sm px-space-md">
<button className="px-2.5 py-1 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm flex items-center gap-1 shadow-sm transition-colors" onClick={(e) => toggleRelay(e.currentTarget, 'OFF-101')}>
<span className="material-symbols-outlined text-sm text-on-secondary-container">power</span>
<span className="relay-state font-bold">ON</span>
</button>
</td>
<td className="py-space-sm px-space-md font-code-sm text-code-sm text-secondary">
<div className="flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span>
<span>2s ago</span>
</div>
</td>
<td className="py-space-sm px-space-md text-right">
<div className="inline-flex items-center gap-1">
<button className="p-1.5 rounded hover:bg-surface-container text-secondary hover:text-on-surface" onClick={() => openCalibrationModal('OFF-101', 'DHT22 #1')} title="Calibrate Sensor">
<span className="material-symbols-outlined text-base">tune</span>
</button>
<button className="p-1.5 rounded hover:bg-surface-container text-secondary hover:text-on-surface" onClick={() => openRelayModal('OFF-101')} title="Relay Assignment">
<span className="material-symbols-outlined text-base">settings_input_component</span>
</button>
<button className="p-1.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface" onClick={() => openDetailsModal('OFF-101', 'Executive Suite 1')} title="Office Details">
<span className="material-symbols-outlined text-base">arrow_forward</span>
</button>
</div>
</td>
</tr>
<tr className="office-row hover:bg-surface-container-low/60 transition-colors" data-floor="Floor 1" data-id="OFF-102" data-lighting="ON" data-name="Hardware R&D Lab" data-occupancy="OCCUPIED" data-person="Dave Kitter">
<td className="py-space-sm px-space-md font-code-sm text-code-sm font-semibold text-on-surface">#OFF-102</td>
<td className="py-space-sm px-space-md">
<div className="font-semibold text-on-surface">Hardware R&D Lab</div>
<div className="text-secondary text-body-sm">Floor 1 • Wing B</div>
</td>
<td className="py-space-sm px-space-md">
<div className="flex items-center gap-space-xs">
<span className="w-6 h-6 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm flex items-center justify-center font-bold">DK</span>
<span className="text-on-surface font-medium">Dave Kitter (4)</span>
</div>
</td>
<td className="py-space-sm px-space-md">
<div className="font-code-sm text-code-sm text-on-surface font-medium">ESP32-Node-02</div>
<div className="font-code-sm text-code-sm text-secondary">192.168.1.102 • 24:6F:28:1A:02</div>
</td>
<td className="py-space-sm px-space-md">
<div className="inline-flex items-center gap-space-xs px-2 py-0.5 rounded bg-surface-container font-code-sm text-code-sm text-on-surface">
<span className="material-symbols-outlined text-sm text-error">thermostat</span>
<span className="font-bold tabular-nums">24.8°C</span>
</div>
</td>
<td className="py-space-sm px-space-md">
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-container-highest text-on-surface font-label-sm text-label-sm">
<span className="w-2 h-2 rounded-full bg-secondary-fixed-variant"></span>
                Occupied
              </span>
</td>
<td className="py-space-sm px-space-md">
<button className="px-2.5 py-1 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm flex items-center gap-1 shadow-sm transition-colors" onClick={(e) => toggleRelay(e.currentTarget, 'OFF-102')}>
<span className="material-symbols-outlined text-sm text-on-secondary-container">power</span>
<span className="relay-state font-bold">ON</span>
</button>
</td>
<td className="py-space-sm px-space-md font-code-sm text-code-sm text-secondary">
<div className="flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span>
<span>1s ago</span>
</div>
</td>
<td className="py-space-sm px-space-md text-right">
<div className="inline-flex items-center gap-1">
<button className="p-1.5 rounded hover:bg-surface-container text-secondary hover:text-on-surface" onClick={() => openCalibrationModal('OFF-102', 'DHT22 #2')} title="Calibrate Sensor">
<span className="material-symbols-outlined text-base">tune</span>
</button>
<button className="p-1.5 rounded hover:bg-surface-container text-secondary hover:text-on-surface" onClick={() => openRelayModal('OFF-102')} title="Relay Assignment">
<span className="material-symbols-outlined text-base">settings_input_component</span>
</button>
<button className="p-1.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface" onClick={() => openDetailsModal('OFF-102', 'Hardware R&D Lab')} title="Office Details">
<span className="material-symbols-outlined text-base">arrow_forward</span>
</button>
</div>
</td>
</tr>
<tr className="office-row hover:bg-surface-container-low/60 transition-colors" data-floor="Floor 1" data-id="OFF-103" data-lighting="OFF" data-name="Design Studio" data-occupancy="VACANT" data-person="Maya Chen">
<td className="py-space-sm px-space-md font-code-sm text-code-sm font-semibold text-on-surface">#OFF-103</td>
<td className="py-space-sm px-space-md">
<div className="font-semibold text-on-surface">Design Studio</div>
<div className="text-secondary text-body-sm">Floor 1 • Wing B</div>
</td>
<td className="py-space-sm px-space-md">
<div className="flex items-center gap-space-xs">
<span className="w-6 h-6 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm flex items-center justify-center font-bold">MC</span>
<span className="text-on-surface font-medium">Maya Chen</span>
</div>
</td>
<td className="py-space-sm px-space-md">
<div className="font-code-sm text-code-sm text-on-surface font-medium">ESP32-Node-03</div>
<div className="font-code-sm text-code-sm text-secondary">192.168.1.103 • 24:6F:28:1A:03</div>
</td>
<td className="py-space-sm px-space-md">
<div className="inline-flex items-center gap-space-xs px-2 py-0.5 rounded bg-surface-container font-code-sm text-code-sm text-on-surface">
<span className="material-symbols-outlined text-sm text-on-tertiary-container">thermostat</span>
<span className="font-bold tabular-nums">20.1°C</span>
</div>
</td>
<td className="py-space-sm px-space-md">
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-container text-secondary font-label-sm text-label-sm">
<span className="w-2 h-2 rounded-full bg-outline-variant"></span>
                Vacant
              </span>
</td>
<td className="py-space-sm px-space-md">
<button className="px-2.5 py-1 rounded bg-surface-container-high text-secondary font-label-sm text-label-sm flex items-center gap-1 transition-colors" onClick={(e) => toggleRelay(e.currentTarget, 'OFF-103')}>
<span className="material-symbols-outlined text-sm">power_off</span>
<span className="relay-state font-bold">OFF</span>
</button>
</td>
<td className="py-space-sm px-space-md font-code-sm text-code-sm text-secondary">
<div className="flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span>
<span>3s ago</span>
</div>
</td>
<td className="py-space-sm px-space-md text-right">
<div className="inline-flex items-center gap-1">
<button className="p-1.5 rounded hover:bg-surface-container text-secondary hover:text-on-surface" onClick={() => openCalibrationModal('OFF-103', 'DHT22 #3')} title="Calibrate Sensor">
<span className="material-symbols-outlined text-base">tune</span>
</button>
<button className="p-1.5 rounded hover:bg-surface-container text-secondary hover:text-on-surface" onClick={() => openRelayModal('OFF-103')} title="Relay Assignment">
<span className="material-symbols-outlined text-base">settings_input_component</span>
</button>
<button className="p-1.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface" onClick={() => openDetailsModal('OFF-103', 'Design Studio')} title="Office Details">
<span className="material-symbols-outlined text-base">arrow_forward</span>
</button>
</div>
</td>
</tr>
<tr className="office-row hover:bg-surface-container-low/60 transition-colors" data-floor="Floor 1" data-id="OFF-104" data-lighting="ON" data-name="Operations War Room" data-occupancy="OCCUPIED" data-person="Samira Khan">
<td className="py-space-sm px-space-md font-code-sm text-code-sm font-semibold text-on-surface">#OFF-104</td>
<td className="py-space-sm px-space-md">
<div className="font-semibold text-on-surface">Operations War Room</div>
<div className="text-secondary text-body-sm">Floor 1 • Central</div>
</td>
<td className="py-space-sm px-space-md">
<div className="flex items-center gap-space-xs">
<span className="w-6 h-6 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm flex items-center justify-center font-bold">SK</span>
<span className="text-on-surface font-medium">Samira Khan (6)</span>
</div>
</td>
<td className="py-space-sm px-space-md">
<div className="font-code-sm text-code-sm text-on-surface font-medium">ESP32-Node-04</div>
<div className="font-code-sm text-code-sm text-secondary">192.168.1.104 • 24:6F:28:1A:04</div>
</td>
<td className="py-space-sm px-space-md">
<div className="inline-flex items-center gap-space-xs px-2 py-0.5 rounded bg-surface-container font-code-sm text-code-sm text-on-surface">
<span className="material-symbols-outlined text-sm text-on-tertiary-container">thermostat</span>
<span className="font-bold tabular-nums">21.8°C</span>
</div>
</td>
<td className="py-space-sm px-space-md">
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-container-highest text-on-surface font-label-sm text-label-sm">
<span className="w-2 h-2 rounded-full bg-secondary-fixed-variant"></span>
                Occupied
              </span>
</td>
<td className="py-space-sm px-space-md">
<button className="px-2.5 py-1 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm flex items-center gap-1 shadow-sm transition-colors" onClick={(e) => toggleRelay(e.currentTarget, 'OFF-104')}>
<span className="material-symbols-outlined text-sm text-on-secondary-container">power</span>
<span className="relay-state font-bold">ON</span>
</button>
</td>
<td className="py-space-sm px-space-md font-code-sm text-code-sm text-secondary">
<div className="flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span>
<span>2s ago</span>
</div>
</td>
<td className="py-space-sm px-space-md text-right">
<div className="inline-flex items-center gap-1">
<button className="p-1.5 rounded hover:bg-surface-container text-secondary hover:text-on-surface" onClick={() => openCalibrationModal('OFF-104', 'DHT22 #4')} title="Calibrate Sensor">
<span className="material-symbols-outlined text-base">tune</span>
</button>
<button className="p-1.5 rounded hover:bg-surface-container text-secondary hover:text-on-surface" onClick={() => openRelayModal('OFF-104')} title="Relay Assignment">
<span className="material-symbols-outlined text-base">settings_input_component</span>
</button>
<button className="p-1.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface" onClick={() => openDetailsModal('OFF-104', 'Operations War Room')} title="Office Details">
<span className="material-symbols-outlined text-base">arrow_forward</span>
</button>
</div>
</td>
</tr>
<tr className="office-row hover:bg-surface-container-low/60 transition-colors" data-floor="Floor 2" data-id="OFF-201" data-lighting="ON" data-name="Firmware Test Bench" data-occupancy="OCCUPIED" data-person="Arun Patel">
<td className="py-space-sm px-space-md font-code-sm text-code-sm font-semibold text-on-surface">#OFF-201</td>
<td className="py-space-sm px-space-md">
<div className="font-semibold text-on-surface">Firmware Test Bench</div>
<div className="text-secondary text-body-sm">Floor 2 • Wing A</div>
</td>
<td className="py-space-sm px-space-md">
<div className="flex items-center gap-space-xs">
<span className="w-6 h-6 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm flex items-center justify-center font-bold">AP</span>
<span className="text-on-surface font-medium">Arun Patel</span>
</div>
</td>
<td className="py-space-sm px-space-md">
<div className="font-code-sm text-code-sm text-on-surface font-medium">ESP32-Node-05</div>
<div className="font-code-sm text-code-sm text-secondary">192.168.1.201 • 24:6F:28:1A:05</div>
</td>
<td className="py-space-sm px-space-md">
<div className="inline-flex items-center gap-space-xs px-2 py-0.5 rounded bg-surface-container font-code-sm text-code-sm text-on-surface">
<span className="material-symbols-outlined text-sm text-on-tertiary-container">thermostat</span>
<span className="font-bold tabular-nums">23.1°C</span>
</div>
</td>
<td className="py-space-sm px-space-md">
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-container-highest text-on-surface font-label-sm text-label-sm">
<span className="w-2 h-2 rounded-full bg-secondary-fixed-variant"></span>
                Occupied
              </span>
</td>
<td className="py-space-sm px-space-md">
<button className="px-2.5 py-1 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm flex items-center gap-1 shadow-sm transition-colors" onClick={(e) => toggleRelay(e.currentTarget, 'OFF-201')}>
<span className="material-symbols-outlined text-sm text-on-secondary-container">power</span>
<span className="relay-state font-bold">ON</span>
</button>
</td>
<td className="py-space-sm px-space-md font-code-sm text-code-sm text-secondary">
<div className="flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span>
<span>1s ago</span>
</div>
</td>
<td className="py-space-sm px-space-md text-right">
<div className="inline-flex items-center gap-1">
<button className="p-1.5 rounded hover:bg-surface-container text-secondary hover:text-on-surface" onClick={() => openCalibrationModal('OFF-201', 'DHT22 #5')} title="Calibrate Sensor">
<span className="material-symbols-outlined text-base">tune</span>
</button>
<button className="p-1.5 rounded hover:bg-surface-container text-secondary hover:text-on-surface" onClick={() => openRelayModal('OFF-201')} title="Relay Assignment">
<span className="material-symbols-outlined text-base">settings_input_component</span>
</button>
<button className="p-1.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface" onClick={() => openDetailsModal('OFF-201', 'Firmware Test Bench')} title="Office Details">
<span className="material-symbols-outlined text-base">arrow_forward</span>
</button>
</div>
</td>
</tr>
<tr className="office-row hover:bg-surface-container-low/60 transition-colors" data-floor="Floor 2" data-id="OFF-202" data-lighting="OFF" data-name="Server & Telecom Annex" data-occupancy="VACANT" data-person="Marcus Vance">
<td className="py-space-sm px-space-md font-code-sm text-code-sm font-semibold text-on-surface">#OFF-202</td>
<td className="py-space-sm px-space-md">
<div className="font-semibold text-on-surface">Server & Telecom Annex</div>
<div className="text-secondary text-body-sm">Floor 2 • Core</div>
</td>
<td className="py-space-sm px-space-md">
<div className="flex items-center gap-space-xs">
<span className="w-6 h-6 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm flex items-center justify-center font-bold">MV</span>
<span className="text-on-surface font-medium">Marcus Vance</span>
</div>
</td>
<td className="py-space-sm px-space-md">
<div className="font-code-sm text-code-sm text-on-surface font-medium">ESP32-Node-06</div>
<div className="font-code-sm text-code-sm text-secondary">192.168.1.202 • 24:6F:28:1A:06</div>
</td>
<td className="py-space-sm px-space-md">
<div className="inline-flex items-center gap-space-xs px-2 py-0.5 rounded bg-surface-container font-code-sm text-code-sm text-on-surface">
<span className="material-symbols-outlined text-sm text-on-tertiary-container">thermostat</span>
<span className="font-bold tabular-nums">19.2°C</span>
</div>
</td>
<td className="py-space-sm px-space-md">
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-container text-secondary font-label-sm text-label-sm">
<span className="w-2 h-2 rounded-full bg-outline-variant"></span>
                Vacant
              </span>
</td>
<td className="py-space-sm px-space-md">
<button className="px-2.5 py-1 rounded bg-surface-container-high text-secondary font-label-sm text-label-sm flex items-center gap-1 transition-colors" onClick={(e) => toggleRelay(e.currentTarget, 'OFF-202')}>
<span className="material-symbols-outlined text-sm">power_off</span>
<span className="relay-state font-bold">OFF</span>
</button>
</td>
<td className="py-space-sm px-space-md font-code-sm text-code-sm text-secondary">
<div className="flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span>
<span>2s ago</span>
</div>
</td>
<td className="py-space-sm px-space-md text-right">
<div className="inline-flex items-center gap-1">
<button className="p-1.5 rounded hover:bg-surface-container text-secondary hover:text-on-surface" onClick={() => openCalibrationModal('OFF-202', 'DHT22 #6')} title="Calibrate Sensor">
<span className="material-symbols-outlined text-base">tune</span>
</button>
<button className="p-1.5 rounded hover:bg-surface-container text-secondary hover:text-on-surface" onClick={() => openRelayModal('OFF-202')} title="Relay Assignment">
<span className="material-symbols-outlined text-base">settings_input_component</span>
</button>
<button className="p-1.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface" onClick={() => openDetailsModal('OFF-202', 'Server & Telecom Annex')} title="Office Details">
<span className="material-symbols-outlined text-base">arrow_forward</span>
</button>
</div>
</td>
</tr>
<tr className="office-row hover:bg-surface-container-low/60 transition-colors" data-floor="Floor 2" data-id="OFF-203" data-lighting="ON" data-name="Conference Room Gamma" data-occupancy="OCCUPIED" data-person="Lukas Meyer">
<td className="py-space-sm px-space-md font-code-sm text-code-sm font-semibold text-on-surface">#OFF-203</td>
<td className="py-space-sm px-space-md">
<div className="font-semibold text-on-surface">Conference Room Gamma</div>
<div className="text-secondary text-body-sm">Floor 2 • Wing B</div>
</td>
<td className="py-space-sm px-space-md">
<div className="flex items-center gap-space-xs">
<span className="w-6 h-6 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm flex items-center justify-center font-bold">LM</span>
<span className="text-on-surface font-medium">Lukas Meyer (2)</span>
</div>
</td>
<td className="py-space-sm px-space-md">
<div className="font-code-sm text-code-sm text-on-surface font-medium">ESP32-Node-07</div>
<div className="font-code-sm text-code-sm text-secondary">192.168.1.203 • 24:6F:28:1A:07</div>
</td>
<td className="py-space-sm px-space-md">
<div className="inline-flex items-center gap-space-xs px-2 py-0.5 rounded bg-surface-container font-code-sm text-code-sm text-on-surface">
<span className="material-symbols-outlined text-sm text-on-tertiary-container">thermostat</span>
<span className="font-bold tabular-nums">22.0°C</span>
</div>
</td>
<td className="py-space-sm px-space-md">
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-container-highest text-on-surface font-label-sm text-label-sm">
<span className="w-2 h-2 rounded-full bg-secondary-fixed-variant"></span>
                Occupied
              </span>
</td>
<td className="py-space-sm px-space-md">
<button className="px-2.5 py-1 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm flex items-center gap-1 shadow-sm transition-colors" onClick={(e) => toggleRelay(e.currentTarget, 'OFF-203')}>
<span className="material-symbols-outlined text-sm text-on-secondary-container">power</span>
<span className="relay-state font-bold">ON</span>
</button>
</td>
<td className="py-space-sm px-space-md font-code-sm text-code-sm text-secondary">
<div className="flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span>
<span>4s ago</span>
</div>
</td>
<td className="py-space-sm px-space-md text-right">
<div className="inline-flex items-center gap-1">
<button className="p-1.5 rounded hover:bg-surface-container text-secondary hover:text-on-surface" onClick={() => openCalibrationModal('OFF-203', 'DHT22 #7')} title="Calibrate Sensor">
<span className="material-symbols-outlined text-base">tune</span>
</button>
<button className="p-1.5 rounded hover:bg-surface-container text-secondary hover:text-on-surface" onClick={() => openRelayModal('OFF-203')} title="Relay Assignment">
<span className="material-symbols-outlined text-base">settings_input_component</span>
</button>
<button className="p-1.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface" onClick={() => openDetailsModal('OFF-203', 'Conference Room Gamma')} title="Office Details">
<span className="material-symbols-outlined text-base">arrow_forward</span>
</button>
</div>
</td>
</tr>
<tr className="office-row hover:bg-surface-container-low/60 transition-colors" data-floor="Floor 2" data-id="OFF-204" data-lighting="OFF" data-name="Quiet Pods & Focus Zone" data-occupancy="VACANT" data-person="Zoe Lind">
<td className="py-space-sm px-space-md font-code-sm text-code-sm font-semibold text-on-surface">#OFF-204</td>
<td className="py-space-sm px-space-md">
<div className="font-semibold text-on-surface">Quiet Pods & Focus Zone</div>
<div className="text-secondary text-body-sm">Floor 2 • East Wing</div>
</td>
<td className="py-space-sm px-space-md">
<div className="flex items-center gap-space-xs">
<span className="w-6 h-6 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm flex items-center justify-center font-bold">ZL</span>
<span className="text-on-surface font-medium">Zoe Lind</span>
</div>
</td>
<td className="py-space-sm px-space-md">
<div className="font-code-sm text-code-sm text-on-surface font-medium">ESP32-Node-08</div>
<div className="font-code-sm text-code-sm text-secondary">192.168.1.204 • 24:6F:28:1A:08</div>
</td>
<td className="py-space-sm px-space-md">
<div className="inline-flex items-center gap-space-xs px-2 py-0.5 rounded bg-surface-container font-code-sm text-code-sm text-on-surface">
<span className="material-symbols-outlined text-sm text-on-tertiary-container">thermostat</span>
<span className="font-bold tabular-nums">20.8°C</span>
</div>
</td>
<td className="py-space-sm px-space-md">
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-container text-secondary font-label-sm text-label-sm">
<span className="w-2 h-2 rounded-full bg-outline-variant"></span>
                Vacant
              </span>
</td>
<td className="py-space-sm px-space-md">
<button className="px-2.5 py-1 rounded bg-surface-container-high text-secondary font-label-sm text-label-sm flex items-center gap-1 transition-colors" onClick={(e) => toggleRelay(e.currentTarget, 'OFF-204')}>
<span className="material-symbols-outlined text-sm">power_off</span>
<span className="relay-state font-bold">OFF</span>
</button>
</td>
<td className="py-space-sm px-space-md font-code-sm text-code-sm text-secondary">
<div className="flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span>
<span>2s ago</span>
</div>
</td>
<td className="py-space-sm px-space-md text-right">
<div className="inline-flex items-center gap-1">
<button className="p-1.5 rounded hover:bg-surface-container text-secondary hover:text-on-surface" onClick={() => openCalibrationModal('OFF-204', 'DHT22 #8')} title="Calibrate Sensor">
<span className="material-symbols-outlined text-base">tune</span>
</button>
<button className="p-1.5 rounded hover:bg-surface-container text-secondary hover:text-on-surface" onClick={() => openRelayModal('OFF-204')} title="Relay Assignment">
<span className="material-symbols-outlined text-base">settings_input_component</span>
</button>
<button className="p-1.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface" onClick={() => openDetailsModal('OFF-204', 'Quiet Pods & Focus Zone')} title="Office Details">
<span className="material-symbols-outlined text-base">arrow_forward</span>
</button>
</div>
</td>
</tr>
</tbody>
</table>
</div>
<div className="hidden grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-space-md" id="cardView">
<div className="office-card bg-surface-container-low p-space-md rounded shadow-sm flex flex-col justify-between gap-space-md" data-floor="Floor 1" data-id="OFF-101" data-lighting="ON" data-name="Executive Suite 1" data-occupancy="OCCUPIED" data-person="Elena Rostova">
<div className="flex items-start justify-between">
<div>
<span className="font-code-sm text-code-sm font-semibold text-secondary">#OFF-101</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface mt-0.5">Executive Suite 1</h3>
<span className="text-body-sm text-secondary">Floor 1 • Wing A</span>
</div>
<span className="px-2 py-0.5 rounded bg-surface-container-highest text-on-surface font-label-sm text-label-sm">Occupied</span>
</div>
<div className="space-y-space-xs">
<div className="flex justify-between items-center text-body-sm">
<span className="text-secondary">Assigned Lead:</span>
<span className="font-medium text-on-surface">Elena Rostova</span>
</div>
<div className="flex justify-between items-center text-body-sm">
<span className="text-secondary">Controller:</span>
<span className="font-code-sm text-code-sm text-on-surface">ESP32-Node-01</span>
</div>
<div className="flex justify-between items-center text-body-sm">
<span className="text-secondary">Temperature:</span>
<span className="font-semibold text-on-surface">22.4°C</span>
</div>
</div>
<div className="flex items-center justify-between pt-space-xs">
<div className="flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span>
<span className="font-code-sm text-code-sm text-secondary">Heartbeat OK</span>
</div>
<button className="px-space-sm py-1 bg-surface-container-lowest text-on-surface font-label-sm text-label-sm rounded shadow-sm hover:bg-surface-container-high transition-colors" onClick={() => openDetailsModal('OFF-101', 'Executive Suite 1')}>
            Inspect Node
          </button>
</div>
</div>
<div className="office-card bg-surface-container-low p-space-md rounded shadow-sm flex flex-col justify-between gap-space-md" data-floor="Floor 1" data-id="OFF-102" data-lighting="ON" data-name="Hardware R&D Lab" data-occupancy="OCCUPIED" data-person="Dave Kitter">
<div className="flex items-start justify-between">
<div>
<span className="font-code-sm text-code-sm font-semibold text-secondary">#OFF-102</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface mt-0.5">Hardware R&D Lab</h3>
<span className="text-body-sm text-secondary">Floor 1 • Wing B</span>
</div>
<span className="px-2 py-0.5 rounded bg-surface-container-highest text-on-surface font-label-sm text-label-sm">Occupied</span>
</div>
<div className="space-y-space-xs">
<div className="flex justify-between items-center text-body-sm">
<span className="text-secondary">Assigned Lead:</span>
<span className="font-medium text-on-surface">Dave Kitter (4)</span>
</div>
<div className="flex justify-between items-center text-body-sm">
<span className="text-secondary">Controller:</span>
<span className="font-code-sm text-code-sm text-on-surface">ESP32-Node-02</span>
</div>
<div className="flex justify-between items-center text-body-sm">
<span className="text-secondary">Temperature:</span>
<span className="font-semibold text-on-surface">24.8°C</span>
</div>
</div>
<div className="flex items-center justify-between pt-space-xs">
<div className="flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span>
<span className="font-code-sm text-code-sm text-secondary">Heartbeat OK</span>
</div>
<button className="px-space-sm py-1 bg-surface-container-lowest text-on-surface font-label-sm text-label-sm rounded shadow-sm hover:bg-surface-container-high transition-colors" onClick={() => openDetailsModal('OFF-102', 'Hardware R&D Lab')}>
            Inspect Node
          </button>
</div>
</div>
<div className="office-card bg-surface-container-low p-space-md rounded shadow-sm flex flex-col justify-between gap-space-md" data-floor="Floor 1" data-id="OFF-103" data-lighting="OFF" data-name="Design Studio" data-occupancy="VACANT" data-person="Maya Chen">
<div className="flex items-start justify-between">
<div>
<span className="font-code-sm text-code-sm font-semibold text-secondary">#OFF-103</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface mt-0.5">Design Studio</h3>
<span className="text-body-sm text-secondary">Floor 1 • Wing B</span>
</div>
<span className="px-2 py-0.5 rounded bg-surface-container text-secondary font-label-sm text-label-sm">Vacant</span>
</div>
<div className="space-y-space-xs">
<div className="flex justify-between items-center text-body-sm">
<span className="text-secondary">Assigned Lead:</span>
<span className="font-medium text-on-surface">Maya Chen</span>
</div>
<div className="flex justify-between items-center text-body-sm">
<span className="text-secondary">Controller:</span>
<span className="font-code-sm text-code-sm text-on-surface">ESP32-Node-03</span>
</div>
<div className="flex justify-between items-center text-body-sm">
<span className="text-secondary">Temperature:</span>
<span className="font-semibold text-on-surface">20.1°C</span>
</div>
</div>
<div className="flex items-center justify-between pt-space-xs">
<div className="flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span>
<span className="font-code-sm text-code-sm text-secondary">Heartbeat OK</span>
</div>
<button className="px-space-sm py-1 bg-surface-container-lowest text-on-surface font-label-sm text-label-sm rounded shadow-sm hover:bg-surface-container-high transition-colors" onClick={() => openDetailsModal('OFF-103', 'Design Studio')}>
            Inspect Node
          </button>
</div>
</div>
<div className="office-card bg-surface-container-low p-space-md rounded shadow-sm flex flex-col justify-between gap-space-md" data-floor="Floor 1" data-id="OFF-104" data-lighting="ON" data-name="Operations War Room" data-occupancy="OCCUPIED" data-person="Samira Khan">
<div className="flex items-start justify-between">
<div>
<span className="font-code-sm text-code-sm font-semibold text-secondary">#OFF-104</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface mt-0.5">Operations War Room</h3>
<span className="text-body-sm text-secondary">Floor 1 • Central</span>
</div>
<span className="px-2 py-0.5 rounded bg-surface-container-highest text-on-surface font-label-sm text-label-sm">Occupied</span>
</div>
<div className="space-y-space-xs">
<div className="flex justify-between items-center text-body-sm">
<span className="text-secondary">Assigned Lead:</span>
<span className="font-medium text-on-surface">Samira Khan (6)</span>
</div>
<div className="flex justify-between items-center text-body-sm">
<span className="text-secondary">Controller:</span>
<span className="font-code-sm text-code-sm text-on-surface">ESP32-Node-04</span>
</div>
<div className="flex justify-between items-center text-body-sm">
<span className="text-secondary">Temperature:</span>
<span className="font-semibold text-on-surface">21.8°C</span>
</div>
</div>
<div className="flex items-center justify-between pt-space-xs">
<div className="flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span>
<span className="font-code-sm text-code-sm text-secondary">Heartbeat OK</span>
</div>
<button className="px-space-sm py-1 bg-surface-container-lowest text-on-surface font-label-sm text-label-sm rounded shadow-sm hover:bg-surface-container-high transition-colors" onClick={() => openDetailsModal('OFF-104', 'Operations War Room')}>
            Inspect Node
          </button>
</div>
</div>
</div>
</div>
<div className="grid grid-cols-1 lg:grid-cols-3 gap-space-md">

<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-headline-sm text-headline-sm text-on-surface">Threshold Policies</span>
<span className="material-symbols-outlined text-secondary">tune</span>
</div>
<p className="font-body-sm text-body-sm text-secondary">Automated setback operates at 24.5°C cooling ceiling, falling back to 19.0°C when PIR occupancy pin drops LOW for more than 15 consecutive minutes.</p>
<div className="mt-space-xs flex items-center gap-space-xs text-body-sm text-on-surface">
<span className="material-symbols-outlined text-base text-on-tertiary-container">done_all</span>
<span>Auto-off relay triggers active on all 8 rooms</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col justify-between">
<div>
<div className="flex items-center justify-between">
<span className="font-headline-sm text-headline-sm text-on-surface">Relay Actuator Safety</span>
<span className="material-symbols-outlined text-secondary">shield</span>
</div>
<p className="font-body-sm text-body-sm text-secondary mt-1">Interlock mechanism prevents in-rush transient currents by staging lighting load toggles with a 350ms delay per office.</p>
</div>

</div>
</div>
<div className="fixed inset-0 bg-primary/40 backdrop-blur-sm z-50 hidden flex items-center justify-center p-space-md" id="modalBackdrop">
<div className="bg-surface-container-lowest rounded-xl max-w-lg w-full p-space-lg shadow-xl flex flex-col gap-space-md" id="modalBox">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-on-surface" id="modalIcon">settings</span>
<h2 className="font-headline-md text-headline-md text-on-surface" id="modalTitle">Node Settings</h2>
</div>
<button className="p-1 rounded hover:bg-surface-container text-secondary" onClick={() => closeModal()}>
<span className="material-symbols-outlined">close</span>
</button>
</div>
<div className="text-body-md text-secondary" id="modalContent">
</div>
<div className="flex items-center justify-end gap-space-sm pt-space-sm">
<button className="px-space-md py-2 rounded bg-surface-container-low text-on-surface font-label-md text-label-md hover:bg-surface-container-high" onClick={() => closeModal()} type="button">Cancel</button>
<button className="px-space-md py-2 rounded bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container" onClick={() => saveModalAction()} type="button">Commit Settings</button>
</div>
</div>
</div>
</div>
    </>
  );
}
