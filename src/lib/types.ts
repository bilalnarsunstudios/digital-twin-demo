export type PropertyType = "villa" | "apartment" | "building";
export type ReservationStatus = "confirmed" | "pending" | "cancelled" | "completed";
export type LeadStage =
  | "new"
  | "qualified"
  | "proposal"
  | "negotiation"
  | "closed_won"
  | "closed_lost";
export type Severity = "low" | "medium" | "high" | "critical";
export type SystemName = "electrical" | "fire" | "gas" | "hvac" | "water";
export type SystemHealth = "healthy" | "warning" | "critical";

export interface Property {
  id: string;
  name: string;
  community: string;
  type: PropertyType;
  floors: number;
  occupancy: number;
}

export interface ClientPreference {
  budgetMin: number;
  budgetMax: number;
  preferredUnitTypes: PropertyType[];
  preferredCommunities: string[];
  amenities: string[];
  moveInWindow: string;
}

export interface Client {
  id: string;
  fullName: string;
  nationality: string;
  phone: string;
  email: string;
  leadStage: LeadStage;
  assignedAgent: string;
  source: string;
  preference: ClientPreference;
  notes: string;
}

export interface Reservation {
  id: string;
  propertyId: string;
  clientId: string;
  unitCode: string;
  reservationDate: string;
  depositAmount: number;
  status: ReservationStatus;
}

export interface CrmActivity {
  id: string;
  clientId: string;
  propertyId: string;
  type: "call" | "email" | "site_visit" | "offer" | "follow_up";
  title: string;
  timestamp: string;
}

export interface ZoneSystemStatus {
  zoneId: string;
  zoneName: string;
  floor: number;
  system: SystemName;
  health: SystemHealth;
  metricLabel: string;
  metricValue: string;
  lastInspection: string;
}

export interface BimAlert {
  id: string;
  propertyId: string;
  zoneId: string;
  system: SystemName;
  severity: Severity;
  title: string;
  description: string;
  createdAt: string;
  acknowledged: boolean;
  /* Visual inspection metadata — replace blueprintAsset with a real file path when real plans are available */
  unitId: string;
  locationLabel: string;
  deviceLabel: string;
  blueprintAsset: string;
  hotspotX: number;
  hotspotY: number;
}

export interface ApartmentUnit {
  id: string;
  propertyId: string;
  label: string;
  zoneId: string;
  floor: number;
  occupancy: "occupied" | "vacant";
}

export interface TelemetryPoint {
  time: string;
  value: number;
}

export interface UnitTelemetry {
  unitId: string;
  electricalLoad: TelemetryPoint[];
  waterFlow: TelemetryPoint[];
  gasPressure: TelemetryPoint[];
  temperature: TelemetryPoint[];
}
