// Auto-generated from Stitch design: employee_attendance. Markup only - behaviour lives in Attendance.jsx.
export default function AttendanceMarkup() {
  return (
    <>
<div className="flex flex-col w-full">
<div className="p-space-lg lg:p-space-xl flex flex-col gap-space-lg max-w-[1720px] mx-auto w-full">
<div className="flex flex-wrap items-center justify-between gap-space-md bg-surface-container-lowest p-space-md rounded-xl shadow-sm">
<div className="flex items-center gap-space-md">
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-on-surface">
<span className="material-symbols-outlined text-2xl">badge</span>
</div>
<div className="flex flex-col">
<div className="flex items-center gap-space-xs">
<h1 className="font-headline-md text-headline-md text-on-surface leading-tight">Employee Pointage & Access Registry</h1>
<span className="font-code-sm text-code-sm bg-surface-container px-space-xs py-0.5 rounded text-secondary font-semibold">BMS-ATTENDANCE-NODE</span>
</div>
<p className="font-body-sm text-body-sm text-secondary">Real-time edge telemetry synchronized with ESP32-WROOM RFID Access Controllers</p>
</div>
</div>
<div className="flex flex-wrap items-center gap-space-sm">
<div className="flex items-center gap-space-xs px-space-sm py-1.5 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
<span className="w-2 h-2 rounded-full bg-secondary-fixed animate-ping"></span>
<span className="w-2 h-2 rounded-full bg-secondary -ml-3"></span>
<span className="font-medium text-secondary">Gate Node 01 • 02:</span>
<span className="font-semibold text-on-surface">ESP32 RFID/NFC Reader Online (Door Access Gate 1 & 2)</span>
</div>
<div className="flex items-center gap-1 bg-surface-container-high px-space-sm py-1 rounded text-on-surface font-code-sm text-code-sm">
<span className="material-symbols-outlined text-sm">wifi_tethering</span>
<span>99.8% Heartbeat</span>
</div>
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">Total Registered Roster</span>
<span className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
<span className="material-symbols-outlined text-lg">groups</span>
</span>
</div>
<div className="flex items-baseline gap-space-xs mt-space-sm">
<span className="font-headline-xl text-headline-xl text-on-surface">22</span>
<span className="font-body-sm text-body-sm text-secondary">Active ID Profiles</span>
</div>
<div className="flex items-center justify-between text-secondary font-label-sm text-label-sm pt-space-xs mt-space-xs">


</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">Present In-Building</span>
<span className="inline-flex items-center gap-1 px-space-xs py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-[11px] font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-on-secondary-fixed animate-pulse"></span>
            Live
          </span>
</div>
<div className="flex items-baseline gap-space-xs mt-space-sm">
<span className="font-headline-xl text-headline-xl text-on-surface">14</span>
<span className="font-body-sm text-body-sm text-secondary font-medium">/ 22 Verified</span>
</div>
<div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden mt-space-xs">
<div className="bg-primary h-full rounded-full transition-all duration-500" style={{'width':'63.6%'}}></div>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">Absent / Off-Premises</span>
<span className="inline-flex items-center gap-1 px-space-xs py-0.5 rounded-full bg-error-container text-on-error-container font-label-sm text-[11px] font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-error"></span>
            8 Pending
          </span>
</div>
<div className="flex items-baseline gap-space-xs mt-space-sm">
<span className="font-headline-xl text-headline-xl text-on-surface">8</span>
<span className="font-body-sm text-body-sm text-secondary">Personnel Outside</span>
</div>
<div className="flex items-center justify-between text-secondary font-label-sm text-label-sm pt-space-xs mt-space-xs">
<span>Scheduled Leaves: 2</span>
<span className="text-error font-medium">Unexcused: 6</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex items-center justify-between">
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">Attendance Rate</span>
<div className="flex items-baseline gap-space-xs mt-1">
<span className="font-headline-xl text-headline-xl text-on-surface">63.6%</span>
</div>
<span className="font-body-sm text-body-sm text-secondary mt-1">Expected peak: 11:30 AM</span>
</div>
<div className="relative w-16 h-16 flex items-center justify-center">
<svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
<path className="text-surface-container" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3.5" />
<path className="text-on-surface" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="63.6, 100" strokeLinecap="round" strokeWidth="3.5" />
</svg>
<span className="absolute font-label-sm text-label-sm font-bold text-on-surface">64%</span>
</div>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-space-md">
<div className="flex flex-wrap items-center gap-space-sm flex-1">
<div className="inline-flex p-1 bg-surface-container rounded-lg">
<button className="px-space-sm py-1 rounded bg-surface-container-lowest text-on-surface font-label-md text-label-md shadow-sm font-semibold" type="button">Today • Oct 24</button>
<button className="px-space-sm py-1 rounded text-secondary hover:text-on-surface font-label-md text-label-md transition-colors" type="button">Yesterday</button>
<button className="px-space-sm py-1 rounded text-secondary hover:text-on-surface font-label-md text-label-md transition-colors flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-sm">date_range</span>
<span>Range</span>
</button>
</div>
<div className="relative flex-1 min-w-[240px]">
<span className="material-symbols-outlined absolute left-3 top-2.5 text-base text-secondary">search</span>
<input className="w-full h-10 pl-9 pr-3 bg-surface-container-low text-on-surface font-body-sm text-body-sm rounded-lg focus:outline-none focus:bg-surface-container-lowest shadow-sm placeholder:text-secondary/70" id="employeeSearchInput" placeholder="Search employee by name, ID, or office..." type="text" />
</div>
<div className="flex items-center gap-1 overflow-x-auto py-0.5">
<button className="px-space-sm py-1.5 rounded-lg bg-on-surface text-surface-container-lowest font-label-sm text-label-sm font-semibold" type="button">All (22)</button>
<button className="px-space-sm py-1.5 rounded-lg bg-surface-container text-secondary hover:text-on-surface font-label-sm text-label-sm" type="button">Present (14)</button>
<button className="px-space-sm py-1.5 rounded-lg bg-surface-container text-secondary hover:text-on-surface font-label-sm text-label-sm" type="button">Absent (8)</button>
<button className="px-space-sm py-1.5 rounded-lg bg-surface-container text-secondary hover:text-on-surface font-label-sm text-label-sm" type="button">Not Recorded (0)</button>
</div>
</div>

</div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
<div className="lg:col-span-8 flex flex-col gap-space-md bg-surface-container-lowest p-space-md rounded-xl shadow-sm overflow-hidden">
<div className="flex items-center justify-between pb-space-xs">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-lg text-secondary">how_to_reg</span>
<h2 className="font-headline-sm text-headline-sm text-on-surface">Registered Personnel Roster</h2>
</div>

</div>
<div className="overflow-x-auto -mx-space-md px-space-md">
<table className="w-full text-left border-collapse min-w-[760px]">
<thead>
<tr className="bg-surface-container-low text-secondary font-label-sm text-label-sm">
<th className="py-2.5 px-3 rounded-l">Employee</th>
<th className="py-2.5 px-3">Assigned Office & Room</th>
<th className="py-2.5 px-3">Arrival</th>
<th className="py-2.5 px-3">Departure</th>
<th className="py-2.5 px-3">Status</th>
<th className="py-2.5 px-3">Method</th>
<th className="py-2.5 px-3 text-right rounded-r">Actions</th>
</tr>
</thead>
<tbody className="font-body-sm text-body-sm divide-y divide-surface-container/60" id="attendanceTableBody">
<tr className="hover:bg-surface-container-low/70 transition-colors">
<td className="py-3 px-3">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-fixed flex items-center justify-center font-semibold text-xs shrink-0">ER</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md font-semibold text-on-surface truncate">Elena Rostova</span>
<span className="font-code-sm text-code-sm text-secondary">EMP-1042</span>
</div>
</div>
</td>
<td className="py-3 px-3 text-on-surface">
<div className="flex flex-col">
<span className="font-medium">Executive Boardroom</span>
<span className="text-xs text-secondary font-code-sm">Room #101</span>
</div>
</td>
<td className="py-3 px-3 font-code-sm text-on-surface font-medium">08:42 AM</td>
<td className="py-3 px-3">
<span className="inline-flex items-center gap-1 font-label-sm text-label-sm font-semibold text-on-surface">
<span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                    In Office
                  </span>
</td>
<td className="py-3 px-3">
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-on-secondary-fixed animate-ping"></span>
                    Present
                  </span>
</td>
<td className="py-3 px-3">
<div className="flex items-center gap-1 text-xs text-secondary">
<span className="material-symbols-outlined text-sm text-on-surface">contactless</span>
<span>RFID Keycard</span>
</div>
</td>
<td className="py-3 px-3 text-right">
<div className="inline-flex items-center gap-1">
<button className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface" title="View Access History" type="button">
<span className="material-symbols-outlined text-base">history</span>
</button>
<button className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface" title="Manual Pointage Adjustment" type="button">
<span className="material-symbols-outlined text-base">edit_note</span>
</button>
</div>
</td>
</tr>
<tr className="hover:bg-surface-container-low/70 transition-colors">
<td className="py-3 px-3">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded-full bg-surface-container text-on-surface flex items-center justify-center font-semibold text-xs shrink-0">DK</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md font-semibold text-on-surface truncate">Devon King</span>
<span className="font-code-sm text-code-sm text-secondary">EMP-1088</span>
</div>
</div>
</td>
<td className="py-3 px-3 text-on-surface">
<div className="flex flex-col">
<span className="font-medium">Hardware IoT Lab</span>
<span className="text-xs text-secondary font-code-sm">Room #102</span>
</div>
</td>
<td className="py-3 px-3 font-code-sm text-on-surface font-medium">08:50 AM</td>
<td className="py-3 px-3">
<span className="inline-flex items-center gap-1 font-label-sm text-label-sm font-semibold text-on-surface">
<span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                    In Office
                  </span>
</td>
<td className="py-3 px-3">
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-on-secondary-fixed"></span>
                    Present
                  </span>
</td>
<td className="py-3 px-3">
<div className="flex items-center gap-1 text-xs text-secondary">
<span className="material-symbols-outlined text-sm text-on-surface">sensors</span>
<span>PIR Auto-Detection</span>
</div>
</td>
<td className="py-3 px-3 text-right">
<div className="inline-flex items-center gap-1">
<button className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface" title="View Access History" type="button">
<span className="material-symbols-outlined text-base">history</span>
</button>
<button className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface" title="Manual Pointage Adjustment" type="button">
<span className="material-symbols-outlined text-base">edit_note</span>
</button>
</div>
</td>
</tr>
<tr className="hover:bg-surface-container-low/70 transition-colors bg-surface-container-lowest">
<td className="py-3 px-3">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded-full bg-error-container text-on-error-container flex items-center justify-center font-semibold text-xs shrink-0">SC</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md font-semibold text-on-surface truncate">Sara Chen</span>
<span className="font-code-sm text-code-sm text-secondary">EMP-1019</span>
</div>
</div>
</td>
<td className="py-3 px-3 text-on-surface">
<div className="flex flex-col">
<span className="font-medium">Software Dev Pod</span>
<span className="text-xs text-secondary font-code-sm">Room #204</span>
</div>
</td>
<td className="py-3 px-3 font-code-sm text-secondary">--</td>
<td className="py-3 px-3 font-code-sm text-secondary">--</td>
<td className="py-3 px-3">
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                    Absent
                  </span>
</td>
<td className="py-3 px-3">
<span className="text-xs text-secondary font-code-sm">No Event</span>
</td>
<td className="py-3 px-3 text-right">
<div className="inline-flex items-center gap-1">
<button className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface" title="View Access History" type="button">
<span className="material-symbols-outlined text-base">history</span>
</button>
<button className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface" title="Manual Pointage Adjustment" type="button">
<span className="material-symbols-outlined text-base">edit_note</span>
</button>
</div>
</td>
</tr>
<tr className="hover:bg-surface-container-low/70 transition-colors">
<td className="py-3 px-3">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded-full bg-surface-container-highest text-on-surface flex items-center justify-center font-semibold text-xs shrink-0">TL</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md font-semibold text-on-surface truncate">Tariq Larsson</span>
<span className="font-code-sm text-code-sm text-secondary">EMP-1102</span>
</div>
</div>
</td>
<td className="py-3 px-3 text-on-surface">
<div className="flex flex-col">
<span className="font-medium">Robotics Testing Bay</span>
<span className="text-xs text-secondary font-code-sm">Room #105</span>
</div>
</td>
<td className="py-3 px-3 font-code-sm text-on-surface font-medium">09:05 AM</td>
<td className="py-3 px-3">
<span className="inline-flex items-center gap-1 font-label-sm text-label-sm font-semibold text-on-surface">
<span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                    In Office
                  </span>
</td>
<td className="py-3 px-3">
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-on-secondary-fixed animate-ping"></span>
                    Present
                  </span>
</td>
<td className="py-3 px-3">
<div className="flex items-center gap-1 text-xs text-secondary">
<span className="material-symbols-outlined text-sm text-on-surface">bluetooth</span>
<span>Mobile Beacon</span>
</div>
</td>
<td className="py-3 px-3 text-right">
<div className="inline-flex items-center gap-1">
<button className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface" title="View Access History" type="button">
<span className="material-symbols-outlined text-base">history</span>
</button>
<button className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface" title="Manual Pointage Adjustment" type="button">
<span className="material-symbols-outlined text-base">edit_note</span>
</button>
</div>
</td>
</tr>
<tr className="hover:bg-surface-container-low/70 transition-colors">
<td className="py-3 px-3">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center font-semibold text-xs shrink-0">MB</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md font-semibold text-on-surface truncate">Maya Benitez</span>
<span className="font-code-sm text-code-sm text-secondary">EMP-1073</span>
</div>
</div>
</td>
<td className="py-3 px-3 text-on-surface">
<div className="flex flex-col">
<span className="font-medium">Operations Center</span>
<span className="text-xs text-secondary font-code-sm">Room #301</span>
</div>
</td>
<td className="py-3 px-3 font-code-sm text-on-surface font-medium">07:55 AM</td>
<td className="py-3 px-3 font-code-sm text-secondary font-medium">13:30 PM</td>
<td className="py-3 px-3">
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    Departed
                  </span>
</td>
<td className="py-3 px-3">
<div className="flex items-center gap-1 text-xs text-secondary">
<span className="material-symbols-outlined text-sm text-on-surface">contactless</span>
<span>RFID Keycard</span>
</div>
</td>
<td className="py-3 px-3 text-right">
<div className="inline-flex items-center gap-1">
<button className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface" title="View Access History" type="button">
<span className="material-symbols-outlined text-base">history</span>
</button>
<button className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface" title="Manual Pointage Adjustment" type="button">
<span className="material-symbols-outlined text-base">edit_note</span>
</button>
</div>
</td>
</tr>
<tr className="hover:bg-surface-container-low/70 transition-colors">
<td className="py-3 px-3">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-fixed flex items-center justify-center font-semibold text-xs shrink-0">KN</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md font-semibold text-on-surface truncate">Koji Nakamura</span>
<span className="font-code-sm text-code-sm text-secondary">EMP-1033</span>
</div>
</div>
</td>
<td className="py-3 px-3 text-on-surface">
<div className="flex flex-col">
<span className="font-medium">Hardware IoT Lab</span>
<span className="text-xs text-secondary font-code-sm">Room #102</span>
</div>
</td>
<td className="py-3 px-3 font-code-sm text-on-surface font-medium">08:14 AM</td>
<td className="py-3 px-3">
<span className="inline-flex items-center gap-1 font-label-sm text-label-sm font-semibold text-on-surface">
<span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                    In Office
                  </span>
</td>
<td className="py-3 px-3">
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-on-secondary-fixed animate-ping"></span>
                    Present
                  </span>
</td>
<td className="py-3 px-3">
<div className="flex items-center gap-1 text-xs text-secondary">
<span className="material-symbols-outlined text-sm text-on-surface">contactless</span>
<span>RFID Keycard</span>
</div>
</td>
<td className="py-3 px-3 text-right">
<div className="inline-flex items-center gap-1">
<button className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface" title="View Access History" type="button">
<span className="material-symbols-outlined text-base">history</span>
</button>
<button className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface" title="Manual Pointage Adjustment" type="button">
<span className="material-symbols-outlined text-base">edit_note</span>
</button>
</div>
</td>
</tr>
<tr className="hover:bg-surface-container-low/70 transition-colors">
<td className="py-3 px-3">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded-full bg-error-container text-on-error-container flex items-center justify-center font-semibold text-xs shrink-0">AA</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md font-semibold text-on-surface truncate">Amina Al-Mansoor</span>
<span className="font-code-sm text-code-sm text-secondary">EMP-1055</span>
</div>
</div>
</td>
<td className="py-3 px-3 text-on-surface">
<div className="flex flex-col">
<span className="font-medium">Finance & Admin Suite</span>
<span className="text-xs text-secondary font-code-sm">Room #210</span>
</div>
</td>
<td className="py-3 px-3 font-code-sm text-secondary">--</td>
<td className="py-3 px-3 font-code-sm text-secondary">--</td>
<td className="py-3 px-3">
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                    Absent
                  </span>
</td>
<td className="py-3 px-3">
<span className="text-xs text-secondary font-code-sm">No Event</span>
</td>
<td className="py-3 px-3 text-right">
<div className="inline-flex items-center gap-1">
<button className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface" title="View Access History" type="button">
<span className="material-symbols-outlined text-base">history</span>
</button>
<button className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface" title="Manual Pointage Adjustment" type="button">
<span className="material-symbols-outlined text-base">edit_note</span>
</button>
</div>
</td>
</tr>
<tr className="hover:bg-surface-container-low/70 transition-colors">
<td className="py-3 px-3">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded-full bg-surface-container text-on-surface flex items-center justify-center font-semibold text-xs shrink-0">LO</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md font-semibold text-on-surface truncate">Liam O'Connor</span>
<span className="font-code-sm text-code-sm text-secondary">EMP-1140</span>
</div>
</div>
</td>
<td className="py-3 px-3 text-on-surface">
<div className="flex flex-col">
<span className="font-medium">Executive Boardroom</span>
<span className="text-xs text-secondary font-code-sm">Room #101</span>
</div>
</td>
<td className="py-3 px-3 font-code-sm text-on-surface font-medium">09:12 AM</td>
<td className="py-3 px-3">
<span className="inline-flex items-center gap-1 font-label-sm text-label-sm font-semibold text-on-surface">
<span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                    In Office
                  </span>
</td>
<td className="py-3 px-3">
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-on-secondary-fixed animate-ping"></span>
                    Present
                  </span>
</td>
<td className="py-3 px-3">
<div className="flex items-center gap-1 text-xs text-secondary">
<span className="material-symbols-outlined text-sm text-on-surface">contactless</span>
<span>RFID Keycard</span>
</div>
</td>
<td className="py-3 px-3 text-right">
<div className="inline-flex items-center gap-1">
<button className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface" title="View Access History" type="button">
<span className="material-symbols-outlined text-base">history</span>
</button>
<button className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface" title="Manual Pointage Adjustment" type="button">
<span className="material-symbols-outlined text-base">edit_note</span>
</button>
</div>
</td>
</tr>
<tr className="hover:bg-surface-container-low/70 transition-colors">
<td className="py-3 px-3">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded-full bg-surface-container-low text-secondary flex items-center justify-center font-semibold text-xs shrink-0">ZS</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md font-semibold text-on-surface truncate">Zoe Schneider</span>
<span className="font-code-sm text-code-sm text-secondary">EMP-1025</span>
</div>
</div>
</td>
<td className="py-3 px-3 text-on-surface">
<div className="flex flex-col">
<span className="font-medium">Software Dev Pod</span>
<span className="text-xs text-secondary font-code-sm">Room #204</span>
</div>
</td>
<td className="py-3 px-3 font-code-sm text-secondary">--</td>
<td className="py-3 px-3 font-code-sm text-secondary">--</td>
<td className="py-3 px-3">
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-surface-container text-secondary font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    On Leave
                  </span>
</td>
<td className="py-3 px-3">
<span className="text-xs text-secondary font-code-sm">HR Approved</span>
</td>
<td className="py-3 px-3 text-right">
<div className="inline-flex items-center gap-1">
<button className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface" title="View Access History" type="button">
<span className="material-symbols-outlined text-base">history</span>
</button>
<button className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface" title="Manual Pointage Adjustment" type="button">
<span className="material-symbols-outlined text-base">edit_note</span>
</button>
</div>
</td>
</tr>
<tr className="hover:bg-surface-container-low/70 transition-colors">
<td className="py-3 px-3">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-fixed flex items-center justify-center font-semibold text-xs shrink-0">JV</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md font-semibold text-on-surface truncate">Jonas Varga</span>
<span className="font-code-sm text-code-sm text-secondary">EMP-1118</span>
</div>
</div>
</td>
<td className="py-3 px-3 text-on-surface">
<div className="flex flex-col">
<span className="font-medium">Robotics Testing Bay</span>
<span className="text-xs text-secondary font-code-sm">Room #105</span>
</div>
</td>
<td className="py-3 px-3 font-code-sm text-on-surface font-medium">09:14 AM</td>
<td className="py-3 px-3">
<span className="inline-flex items-center gap-1 font-label-sm text-label-sm font-semibold text-on-surface">
<span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                    In Office
                  </span>
</td>
<td className="py-3 px-3">
<span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-on-secondary-fixed"></span>
                    Present
                  </span>
</td>
<td className="py-3 px-3">
<div className="flex items-center gap-1 text-xs text-secondary">
<span className="material-symbols-outlined text-sm text-on-surface">sensors</span>
<span>PIR Auto-Detection</span>
</div>
</td>
<td className="py-3 px-3 text-right">
<div className="inline-flex items-center gap-1">
<button className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface" title="View Access History" type="button">
<span className="material-symbols-outlined text-base">history</span>
</button>
<button className="p-1 rounded hover:bg-surface-container text-secondary hover:text-on-surface" title="Manual Pointage Adjustment" type="button">
<span className="material-symbols-outlined text-base">edit_note</span>
</button>
</div>
</td>
</tr>
</tbody>
</table>
</div>
<div className="flex flex-wrap items-center justify-between gap-space-sm pt-space-xs text-secondary font-label-sm text-label-sm">
<span>Showing 1 to 10 of 22 entries</span>
<div className="flex items-center gap-1">
<button className="px-2.5 py-1 rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-medium disabled:opacity-40" disabled="" type="button">Previous</button>
<button className="w-7 h-7 rounded bg-on-surface text-surface-container-lowest font-medium flex items-center justify-center" type="button">1</button>
<button className="w-7 h-7 rounded hover:bg-surface-container text-on-surface font-medium flex items-center justify-center" type="button">2</button>
<button className="w-7 h-7 rounded hover:bg-surface-container text-on-surface font-medium flex items-center justify-center" type="button">3</button>
<button className="px-2.5 py-1 rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-medium" type="button">Next</button>
</div>
</div>
</div>
<div className="lg:col-span-4 flex flex-col gap-space-md">
<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col">
<div className="flex items-center justify-between pb-space-sm">
<div className="flex items-center gap-space-xs">
<span className="w-2.5 h-2.5 rounded-full bg-secondary-fixed animate-ping"></span>
<h2 className="font-headline-sm text-headline-sm text-on-surface">Live Entrance Stream</h2>
</div>
<span className="font-code-sm text-code-sm text-secondary">MQTT #bms/pointage/rfid</span>
</div>
<p className="font-body-sm text-body-sm text-secondary mb-space-sm">Real-time gate arrivals and access card taps broadcast from ESP32 edge reader nodes.</p>
<div className="flex flex-col gap-space-sm" id="pointageStreamContainer">
<div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col gap-1 transition-all hover:bg-surface-container">
<div className="flex items-center justify-between text-xs font-code-sm">
<span className="font-semibold text-on-surface">09:14:22 UTC</span>
<span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface font-label-sm text-[10px]">Gate 1: North</span>
</div>
<div className="flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface">
<span className="material-symbols-outlined text-base text-secondary">contactless</span>
<span className="font-semibold">Elena Rostova</span>
<span className="text-secondary font-code-sm">(EMP-1042)</span>
</div>
<div className="flex items-center justify-between text-xs text-secondary">
<span>Badged into Office 101</span>
<span className="font-code-sm text-on-surface font-medium">ESP32-RFID-01</span>
</div>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col gap-1 transition-all hover:bg-surface-container">
<div className="flex items-center justify-between text-xs font-code-sm">
<span className="font-semibold text-on-surface">09:12:05 UTC</span>
<span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface font-label-sm text-[10px]">Gate 2: West</span>
</div>
<div className="flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface">
<span className="material-symbols-outlined text-base text-secondary">contactless</span>
<span className="font-semibold">Liam O'Connor</span>
<span className="text-secondary font-code-sm">(EMP-1140)</span>
</div>
<div className="flex items-center justify-between text-xs text-secondary">
<span>Badged into Office 101</span>
<span className="font-code-sm text-on-surface font-medium">ESP32-RFID-02</span>
</div>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col gap-1 transition-all hover:bg-surface-container">
<div className="flex items-center justify-between text-xs font-code-sm">
<span className="font-semibold text-on-surface">09:05:41 UTC</span>
<span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface font-label-sm text-[10px]">BLE Beacon</span>
</div>
<div className="flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface">
<span className="material-symbols-outlined text-base text-secondary">bluetooth</span>
<span className="font-semibold">Tariq Larsson</span>
<span className="text-secondary font-code-sm">(EMP-1102)</span>
</div>
<div className="flex items-center justify-between text-xs text-secondary">
<span>Auto-detected at Lab 105</span>
<span className="font-code-sm text-on-surface font-medium">ESP32-BLE-NODE4</span>
</div>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col gap-1 transition-all hover:bg-surface-container">
<div className="flex items-center justify-between text-xs font-code-sm">
<span className="font-semibold text-on-surface">08:50:18 UTC</span>
<span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface font-label-sm text-[10px]">Gate 1: North</span>
</div>
<div className="flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface">
<span className="material-symbols-outlined text-base text-secondary">sensors</span>
<span className="font-semibold">Devon King</span>
<span className="text-secondary font-code-sm">(EMP-1088)</span>
</div>
<div className="flex items-center justify-between text-xs text-secondary">
<span>PIR Motion Confirmed in Lab 102</span>
<span className="font-code-sm text-on-surface font-medium">ESP32-PIR-G1</span>
</div>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col gap-1 transition-all hover:bg-surface-container">
<div className="flex items-center justify-between text-xs font-code-sm">
<span className="font-semibold text-on-surface">08:42:02 UTC</span>
<span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface font-label-sm text-[10px]">Gate 1: North</span>
</div>
<div className="flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface">
<span className="material-symbols-outlined text-base text-secondary">contactless</span>
<span className="font-semibold">Elena Rostova</span>
<span className="text-secondary font-code-sm">(EMP-1042)</span>
</div>
<div className="flex items-center justify-between text-xs text-secondary">
<span>Access Granted - Turnstile Open</span>
<span className="font-code-sm text-on-surface font-medium">ESP32-RFID-01</span>
</div>
</div>
</div>
<div className="mt-space-md pt-space-xs flex items-center justify-between">
<button className="text-on-surface hover:text-secondary font-label-sm text-label-sm font-semibold flex items-center gap-1" type="button">
<span>View Full Access Log</span>
<span className="material-symbols-outlined text-sm">arrow_forward</span>
</button>
</div>
</div>

</div>
</div>
</div>
</div>
    </>
  );
}
