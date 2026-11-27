// Shown only when the Express API is unreachable, so the UI never renders empty.
export const fallbackOffices = [
  { officeId: '101', code: 'OFF-101', name: 'Executive Boardroom', floor: 'FL-01', node: 'ESP32-Node-01', ip: '192.168.1.101', mac: 'A4:CF:12:01:0A:1B', lead: 'Sarah Jenkins', occupants: 4, roster: 6, temperature: 21.8, humidity: 46, co2: 480, lightOn: true, relayMode: 'Manual Override', powerWatts: 180, dimmer: 85, status: 'Normal', rssi: -61, setpoint: 22 },
  { officeId: '102', code: 'OFF-102', name: 'Hardware Engineering Lab', floor: 'FL-01', node: 'ESP32-Node-02', ip: '192.168.1.102', mac: 'A4:CF:12:01:0A:2C', lead: 'Alex Rivera', occupants: 1, roster: 4, temperature: 24.6, humidity: 41, co2: 610, lightOn: true, relayMode: 'Automatic (PIR Sensor)', powerWatts: 140, dimmer: 70, status: 'Warning: Heat', rssi: -64, setpoint: 22.5 },
  { officeId: '103', code: 'OFF-103', name: 'Development Hub', floor: 'FL-01', node: 'ESP32-Node-03', ip: '192.168.1.103', mac: 'A4:CF:12:01:0A:3D', lead: 'Priya Shah', occupants: 3, roster: 6, temperature: 22.1, humidity: 48, co2: 520, lightOn: true, relayMode: 'Automatic (PIR Sensor)', powerWatts: 210, dimmer: 90, status: 'Normal', rssi: -58, setpoint: 22 },
  { officeId: '104', code: 'OFF-104', name: 'Operations War Room', floor: 'FL-01', node: 'ESP32-Node-04', ip: '192.168.1.104', mac: 'A4:CF:12:01:0A:4E', lead: 'Marcus Chen', occupants: 0, roster: 8, temperature: 21.5, humidity: 45, co2: 430, lightOn: false, relayMode: 'Eco Schedule', powerWatts: 0, dimmer: 60, status: 'Standby', rssi: -67, setpoint: 22 },
  { officeId: '105', code: 'OFF-105', name: 'Server Closet A', floor: 'FL-01', node: 'ESP32-Node-05', ip: '192.168.1.105', mac: 'A4:CF:12:01:0A:5F', lead: 'IT Operations', occupants: 0, roster: 0, temperature: 19.2, humidity: 38, co2: 390, lightOn: false, relayMode: 'Eco Schedule', powerWatts: 0, dimmer: 40, status: 'Normal', rssi: -71, setpoint: 19 },
  { officeId: '106', code: 'OFF-106', name: 'Design Studio', floor: 'FL-01', node: 'ESP32-Node-06', ip: '192.168.1.106', mac: 'A4:CF:12:01:0A:60', lead: 'Elena Rostova', occupants: 2, roster: 5, temperature: 25.8, humidity: 52, co2: 730, lightOn: true, relayMode: 'Manual Override', powerWatts: 280, dimmer: 100, status: 'Critical', rssi: -62, setpoint: 21 },
  { officeId: '201', code: 'OFF-201', name: 'Firmware Test Bench', floor: 'FL-02', node: 'ESP32-Node-07', ip: '192.168.1.201', mac: 'A4:CF:12:02:0A:71', lead: 'Daniel Okafor', occupants: 2, roster: 3, temperature: 22.9, humidity: 44, co2: 500, lightOn: true, relayMode: 'Automatic (PIR Sensor)', powerWatts: 95, dimmer: 65, status: 'Normal', rssi: -60, setpoint: 22 },
  { officeId: '204', code: 'OFF-204', name: 'Conference Room Gamma', floor: 'FL-02', node: 'ESP32-Node-12', ip: '192.168.1.204', mac: 'A4:CF:12:02:0A:8C', lead: 'Facilities Desk', occupants: 0, roster: 10, temperature: 22.4, humidity: 47, co2: 450, lightOn: false, relayMode: 'Eco Schedule', powerWatts: 0, dimmer: 75, status: 'Standby', rssi: -66, setpoint: 22 },
];

const names = ['Sarah Jenkins', 'Alex Rivera', 'Priya Shah', 'Marcus Chen', 'Elena Rostova', 'Daniel Okafor', 'Olivia Bennett', 'Lucas Moreau', 'Mia Nakamura', 'Noah Williams', 'Ava Patel', 'Ethan Brooks', 'Isabella Costa', 'Liam Fitzgerald', 'Zoe Hartman', 'Kai Andersen', 'Nora Haddad', 'Oscar Lindqvist', 'Ruby Nguyen', 'Theo Papadopoulos', 'Emma Svensson', 'Yusuf Demir'];

export const fallbackEmployees = names.map((name, i) => ({
  employeeId: `EMP-${String(i + 101).padStart(4, '0')}`,
  name,
  role: ['Vice President of Operations', 'Senior Hardware Engineer', 'Full Stack Developer', 'Operations Manager', 'Senior Facilities Director', 'Firmware Engineer', 'Product Designer', 'Network Engineer', 'Data Analyst', 'Security Officer'][i % 10],
  department: ['Facilities', 'Engineering', 'Operations'][i % 3],
  officeId: fallbackOffices[i % fallbackOffices.length].officeId,
  badgeId: `RFID-${4821 + i}`,
  present: i < 14,
}));

const activitySeeds = [
  ['ACCESS', 'Employee entered', 'Sarah Jenkins swiped badge at BLDG-A / FL-01', 'Suite 101', '101', 'NORMAL', 'ESP32-Node-01', 'Sarah Jenkins'],
  ['RELAY', 'Light turned ON', 'PIR trigger: occupancy detected', 'Hardware Lab 102', '102', 'NORMAL', 'ESP32-Node-02', ''],
  ['TELEMETRY', 'Temperature reading received', '22.4 °C / 46% RH / 480 ppm', 'Dev Hub 103', '103', 'NORMAL', 'ESP32-Node-03', ''],
  ['ACCESS', 'Employee exited', 'Marcus Chen badged out of war room', 'Operations War Room', '104', 'NORMAL', 'ESP32-Node-04', 'Marcus Chen'],
  ['TELEMETRY', 'Temperature warning detected', 'Threshold 25.5 °C exceeded (25.8 °C)', 'Design Studio 106', '106', 'CRITICAL', 'ESP32-Node-06', ''],
  ['RELAY', 'HVAC fan coil engaged', 'Cooling sequence started by PID controller', 'Hardware Lab 102', '102', 'WARNING', 'ESP32-Node-02', ''],
  ['SYSTEM', 'ESP32 heartbeat received', 'Mesh ping 12ms - QoS1 acknowledged', 'All nodes', '', 'NORMAL', 'ESP32-Gateway', ''],
  ['ACCESS', 'Employee entered', 'Elena Rostova swiped badge at main entrance', 'Suite 106', '106', 'NORMAL', 'ESP32-Node-06', 'Elena Rostova'],
  ['TELEMETRY', 'CO2 drift detected', '732 ppm - ventilation boost requested', 'Design Studio 106', '106', 'WARNING', 'ESP32-Node-06', ''],
  ['RELAY', 'Light turned OFF', 'Eco schedule: zone vacant for 15 minutes', 'Conference Rm 204', '204', 'NORMAL', 'ESP32-Node-12', ''],
];

export const fallbackActivities = activitySeeds.map(([type, description, detail, location, officeId, severity, node, user], i) => ({
  type, description, detail, location, officeId, severity, node, user,
  timestamp: new Date(Date.now() - (i + 1) * 3 * 60 * 1000).toISOString(),
  _id: `local-${i}`,
}));

export const fallbackDashboard = {
  totalOffices: fallbackOffices.length,
  activeOffices: 6,
  standbyOffices: 2,
  employeesPresent: 14,
  employeeRoster: fallbackEmployees.length,
  occupancyPercent: 63.6,
  averageTemperature: 22.4,
  minTemperature: 19.2,
  maxTemperature: 25.8,
  activeLights: 5,
  totalOfficesForLighting: 8,
  currentLoadKW: 1.42,
  alertCount: 2,
  recentActivity: fallbackActivities.slice(0, 6),
  offices: fallbackOffices,
};
