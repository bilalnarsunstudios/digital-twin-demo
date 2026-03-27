import { ApartmentUnit, BimAlert, UnitTelemetry, ZoneSystemStatus } from "@/lib/types";

export const zoneStatuses: ZoneSystemStatus[] = [
  { zoneId: "z-a1", zoneName: "Tower A / Floor 22 East", floor: 22, system: "electrical", health: "healthy", metricLabel: "Load", metricValue: "68%", lastInspection: "2026-03-21" },
  { zoneId: "z-a1", zoneName: "Tower A / Floor 22 East", floor: 22, system: "fire", health: "healthy", metricLabel: "Detector uptime", metricValue: "99.2%", lastInspection: "2026-03-20" },
  { zoneId: "z-a1", zoneName: "Tower A / Floor 22 East", floor: 22, system: "gas", health: "warning", metricLabel: "Pressure delta", metricValue: "9.1%", lastInspection: "2026-03-19" },
  { zoneId: "z-a2", zoneName: "Tower A / Floor 15 West", floor: 15, system: "electrical", health: "warning", metricLabel: "Panel temp", metricValue: "74 C", lastInspection: "2026-03-23" },
  { zoneId: "z-a2", zoneName: "Tower A / Floor 15 West", floor: 15, system: "fire", health: "healthy", metricLabel: "Hydrant pressure", metricValue: "7.8 bar", lastInspection: "2026-03-22" },
  { zoneId: "z-a2", zoneName: "Tower A / Floor 15 West", floor: 15, system: "gas", health: "healthy", metricLabel: "Flow stability", metricValue: "96.7%", lastInspection: "2026-03-21" },
  { zoneId: "z-v1", zoneName: "Villa 12 / Ground Utility", floor: 0, system: "electrical", health: "critical", metricLabel: "Breaker anomaly", metricValue: "3 events", lastInspection: "2026-03-24" },
  { zoneId: "z-v1", zoneName: "Villa 12 / Ground Utility", floor: 0, system: "fire", health: "warning", metricLabel: "Pump standby", metricValue: "87%", lastInspection: "2026-03-24" },
  { zoneId: "z-v1", zoneName: "Villa 12 / Ground Utility", floor: 0, system: "gas", health: "healthy", metricLabel: "Leak score", metricValue: "0 alerts", lastInspection: "2026-03-23" },
  { zoneId: "z-b3", zoneName: "Skyline Tower B / Plant Room", floor: 57, system: "hvac", health: "warning", metricLabel: "Chiller efficiency", metricValue: "81%", lastInspection: "2026-03-20" },
  { zoneId: "z-b3", zoneName: "Skyline Tower B / Plant Room", floor: 57, system: "water", health: "healthy", metricLabel: "Pump uptime", metricValue: "99.5%", lastInspection: "2026-03-22" },
  { zoneId: "z-a3", zoneName: "Tower A / Floor 19 Core", floor: 19, system: "electrical", health: "healthy", metricLabel: "Load", metricValue: "59%", lastInspection: "2026-03-24" },
  { zoneId: "z-a3", zoneName: "Tower A / Floor 19 Core", floor: 19, system: "fire", health: "warning", metricLabel: "Detector battery", metricValue: "78%", lastInspection: "2026-03-23" },
  { zoneId: "z-a3", zoneName: "Tower A / Floor 19 Core", floor: 19, system: "gas", health: "healthy", metricLabel: "Leak score", metricValue: "0 alerts", lastInspection: "2026-03-23" },
  { zoneId: "z-b4", zoneName: "Skyline Tower B / Floor 34 North", floor: 34, system: "electrical", health: "warning", metricLabel: "Panel temp", metricValue: "70 C", lastInspection: "2026-03-24" },
  { zoneId: "z-b4", zoneName: "Skyline Tower B / Floor 34 North", floor: 34, system: "fire", health: "healthy", metricLabel: "Sprinkler pressure", metricValue: "7.3 bar", lastInspection: "2026-03-24" },
  { zoneId: "z-b4", zoneName: "Skyline Tower B / Floor 34 North", floor: 34, system: "gas", health: "healthy", metricLabel: "Pressure delta", metricValue: "3.2%", lastInspection: "2026-03-23" },
];

export const bimAlerts: BimAlert[] = [
  {
    id: "alt-001",
    propertyId: "prop-01",
    zoneId: "z-v1",
    system: "electrical",
    severity: "critical",
    title: "Repeated breaker trip detected",
    description: "Main utility panel shows repeated trip events in the last 4 hours. Technician dispatch is recommended.",
    createdAt: "2026-03-24T08:12:00Z",
    acknowledged: false,
    unitId: "unit-v12",
    locationLabel: "Villa 12 · Ground Utility Room",
    deviceLabel: "Main Distribution Board",
    blueprintAsset: "/blueprints/villa-ground.svg",
    hotspotX: 28,
    hotspotY: 62,
  },
  {
    id: "alt-002",
    propertyId: "prop-02",
    zoneId: "z-a2",
    system: "electrical",
    severity: "high",
    title: "Panel temperature above threshold",
    description: "Floor 15 west panel temperature exceeded nominal threshold for 22 minutes.",
    createdAt: "2026-03-23T18:42:00Z",
    acknowledged: true,
    unitId: "unit-a1510",
    locationLabel: "Tower A · Floor 15 West",
    deviceLabel: "Electrical Panel EB-15W",
    blueprintAsset: "/blueprints/apartment-floor.svg",
    hotspotX: 72,
    hotspotY: 38,
  },
  {
    id: "alt-003",
    propertyId: "prop-02",
    zoneId: "z-a1",
    system: "gas",
    severity: "medium",
    title: "Gas pressure fluctuation",
    description: "Pressure delta variance exceeded baseline; no leakage detected.",
    createdAt: "2026-03-23T09:16:00Z",
    acknowledged: true,
    unitId: "unit-a2204",
    locationLabel: "Tower A · Floor 22 East",
    deviceLabel: "Gas Meter GM-22E",
    blueprintAsset: "/blueprints/apartment-floor.svg",
    hotspotX: 54,
    hotspotY: 74,
  },
  {
    id: "alt-004",
    propertyId: "prop-03",
    zoneId: "z-b3",
    system: "hvac",
    severity: "low",
    title: "Chiller efficiency drop",
    description: "Efficiency declined by 4% over 72h trend window. Preventive maintenance suggested.",
    createdAt: "2026-03-22T14:28:00Z",
    acknowledged: false,
    unitId: "unit-b3407",
    locationLabel: "Tower B · Plant Room Floor 57",
    deviceLabel: "Chiller Unit CU-B1",
    blueprintAsset: "/blueprints/plant-room.svg",
    hotspotX: 45,
    hotspotY: 40,
  },
  {
    id: "alt-005",
    propertyId: "prop-03",
    zoneId: "z-b4",
    system: "electrical",
    severity: "high",
    title: "Distribution panel hotspot",
    description: "Thermal camera indicates hotspot near feeder #3 on floor 34 north.",
    createdAt: "2026-03-24T05:54:00Z",
    acknowledged: false,
    unitId: "unit-b3410",
    locationLabel: "Tower B · Floor 34 North",
    deviceLabel: "Feeder Panel FP-34N / Feeder #3",
    blueprintAsset: "/blueprints/apartment-floor.svg",
    hotspotX: 68,
    hotspotY: 30,
  },
  {
    id: "alt-006",
    propertyId: "prop-02",
    zoneId: "z-a3",
    system: "fire",
    severity: "medium",
    title: "Detector battery below threshold",
    description: "Battery levels in detector group F19 dropped below recommended threshold.",
    createdAt: "2026-03-24T07:18:00Z",
    acknowledged: false,
    unitId: "unit-a1908",
    locationLabel: "Tower A · Floor 19 Core",
    deviceLabel: "Smoke Detector SD-F19-C",
    blueprintAsset: "/blueprints/apartment-floor.svg",
    hotspotX: 38,
    hotspotY: 55,
  },
];

export const apartmentUnits: ApartmentUnit[] = [
  { id: "unit-a2204", propertyId: "prop-02", label: "A-2204", zoneId: "z-a1", floor: 22, occupancy: "occupied" },
  { id: "unit-a1510", propertyId: "prop-02", label: "A-1510", zoneId: "z-a2", floor: 15, occupancy: "vacant" },
  { id: "unit-v12", propertyId: "prop-01", label: "V-12", zoneId: "z-v1", floor: 0, occupancy: "occupied" },
  { id: "unit-b3407", propertyId: "prop-03", label: "B-3407", zoneId: "z-b3", floor: 34, occupancy: "occupied" },
  { id: "unit-a1908", propertyId: "prop-02", label: "A-1908", zoneId: "z-a3", floor: 19, occupancy: "occupied" },
  { id: "unit-b3410", propertyId: "prop-03", label: "B-3410", zoneId: "z-b4", floor: 34, occupancy: "vacant" },
  { id: "unit-v08", propertyId: "prop-01", label: "V-08", zoneId: "z-v1", floor: 0, occupancy: "occupied" },
];

export const unitTelemetry: UnitTelemetry[] = [
  {
    unitId: "unit-a2204",
    electricalLoad: [
      { time: "08:00", value: 61 }, { time: "10:00", value: 64 }, { time: "12:00", value: 69 },
      { time: "14:00", value: 71 }, { time: "16:00", value: 68 },
    ],
    waterFlow: [
      { time: "08:00", value: 42 }, { time: "10:00", value: 50 }, { time: "12:00", value: 47 },
      { time: "14:00", value: 55 }, { time: "16:00", value: 49 },
    ],
    gasPressure: [
      { time: "08:00", value: 88 }, { time: "10:00", value: 86 }, { time: "12:00", value: 84 },
      { time: "14:00", value: 82 }, { time: "16:00", value: 85 },
    ],
    temperature: [
      { time: "08:00", value: 22.1 }, { time: "10:00", value: 23.4 }, { time: "12:00", value: 24.8 },
      { time: "14:00", value: 25.2 }, { time: "16:00", value: 24.1 },
    ],
  },
  {
    unitId: "unit-a1510",
    electricalLoad: [
      { time: "08:00", value: 44 }, { time: "10:00", value: 45 }, { time: "12:00", value: 43 },
      { time: "14:00", value: 47 }, { time: "16:00", value: 46 },
    ],
    waterFlow: [
      { time: "08:00", value: 32 }, { time: "10:00", value: 30 }, { time: "12:00", value: 29 },
      { time: "14:00", value: 33 }, { time: "16:00", value: 31 },
    ],
    gasPressure: [
      { time: "08:00", value: 90 }, { time: "10:00", value: 91 }, { time: "12:00", value: 90 },
      { time: "14:00", value: 92 }, { time: "16:00", value: 91 },
    ],
    temperature: [
      { time: "08:00", value: 21.5 }, { time: "10:00", value: 22.0 }, { time: "12:00", value: 22.8 },
      { time: "14:00", value: 23.5 }, { time: "16:00", value: 23.1 },
    ],
  },
  {
    unitId: "unit-v12",
    electricalLoad: [
      { time: "08:00", value: 71 }, { time: "10:00", value: 79 }, { time: "12:00", value: 83 },
      { time: "14:00", value: 88 }, { time: "16:00", value: 85 },
    ],
    waterFlow: [
      { time: "08:00", value: 52 }, { time: "10:00", value: 54 }, { time: "12:00", value: 57 },
      { time: "14:00", value: 60 }, { time: "16:00", value: 58 },
    ],
    gasPressure: [
      { time: "08:00", value: 80 }, { time: "10:00", value: 78 }, { time: "12:00", value: 77 },
      { time: "14:00", value: 76 }, { time: "16:00", value: 74 },
    ],
    temperature: [
      { time: "08:00", value: 24.0 }, { time: "10:00", value: 25.5 }, { time: "12:00", value: 27.2 },
      { time: "14:00", value: 28.6 }, { time: "16:00", value: 27.8 },
    ],
  },
  {
    unitId: "unit-b3407",
    electricalLoad: [
      { time: "08:00", value: 58 }, { time: "10:00", value: 63 }, { time: "12:00", value: 65 },
      { time: "14:00", value: 61 }, { time: "16:00", value: 59 },
    ],
    waterFlow: [
      { time: "08:00", value: 41 }, { time: "10:00", value: 44 }, { time: "12:00", value: 46 },
      { time: "14:00", value: 43 }, { time: "16:00", value: 42 },
    ],
    gasPressure: [
      { time: "08:00", value: 89 }, { time: "10:00", value: 88 }, { time: "12:00", value: 87 },
      { time: "14:00", value: 88 }, { time: "16:00", value: 89 },
    ],
    temperature: [
      { time: "08:00", value: 22.8 }, { time: "10:00", value: 23.2 }, { time: "12:00", value: 24.0 },
      { time: "14:00", value: 24.5 }, { time: "16:00", value: 23.9 },
    ],
  },
  {
    unitId: "unit-a1908",
    electricalLoad: [
      { time: "08:00", value: 54 }, { time: "10:00", value: 56 }, { time: "12:00", value: 57 },
      { time: "14:00", value: 60 }, { time: "16:00", value: 58 },
    ],
    waterFlow: [
      { time: "08:00", value: 38 }, { time: "10:00", value: 41 }, { time: "12:00", value: 40 },
      { time: "14:00", value: 43 }, { time: "16:00", value: 39 },
    ],
    gasPressure: [
      { time: "08:00", value: 91 }, { time: "10:00", value: 90 }, { time: "12:00", value: 89 },
      { time: "14:00", value: 90 }, { time: "16:00", value: 90 },
    ],
    temperature: [
      { time: "08:00", value: 21.9 }, { time: "10:00", value: 22.7 }, { time: "12:00", value: 23.5 },
      { time: "14:00", value: 24.1 }, { time: "16:00", value: 23.8 },
    ],
  },
  {
    unitId: "unit-b3410",
    electricalLoad: [
      { time: "08:00", value: 47 }, { time: "10:00", value: 49 }, { time: "12:00", value: 50 },
      { time: "14:00", value: 48 }, { time: "16:00", value: 46 },
    ],
    waterFlow: [
      { time: "08:00", value: 30 }, { time: "10:00", value: 31 }, { time: "12:00", value: 30 },
      { time: "14:00", value: 32 }, { time: "16:00", value: 31 },
    ],
    gasPressure: [
      { time: "08:00", value: 93 }, { time: "10:00", value: 92 }, { time: "12:00", value: 91 },
      { time: "14:00", value: 92 }, { time: "16:00", value: 91 },
    ],
    temperature: [
      { time: "08:00", value: 20.5 }, { time: "10:00", value: 21.0 }, { time: "12:00", value: 21.4 },
      { time: "14:00", value: 22.0 }, { time: "16:00", value: 21.8 },
    ],
  },
  {
    unitId: "unit-v08",
    electricalLoad: [
      { time: "08:00", value: 66 }, { time: "10:00", value: 69 }, { time: "12:00", value: 73 },
      { time: "14:00", value: 75 }, { time: "16:00", value: 72 },
    ],
    waterFlow: [
      { time: "08:00", value: 48 }, { time: "10:00", value: 49 }, { time: "12:00", value: 51 },
      { time: "14:00", value: 53 }, { time: "16:00", value: 50 },
    ],
    gasPressure: [
      { time: "08:00", value: 84 }, { time: "10:00", value: 83 }, { time: "12:00", value: 82 },
      { time: "14:00", value: 83 }, { time: "16:00", value: 81 },
    ],
    temperature: [
      { time: "08:00", value: 23.2 }, { time: "10:00", value: 24.1 }, { time: "12:00", value: 25.4 },
      { time: "14:00", value: 26.0 }, { time: "16:00", value: 25.5 },
    ],
  },
];
