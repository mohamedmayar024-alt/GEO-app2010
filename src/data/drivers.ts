export const RIYADH_AREAS = [
  'حي السلام',
  'حي الورود',
  'حي النرجس',
  'حي الياسمين',
  'حي الربيع',
  'حي الملقا',
  'حي العليا',
  'حي الملز',
  'حي السليمانية',
  'حي جرير',
  'حي الشهداء',
  'حي الروضة',
] as const;

export type AreaName = (typeof RIYADH_AREAS)[number];

export type DriverStatus = 'pending' | 'verified';

export interface Driver {
  id: string;
  name: string;
  phone: string;
  area: string;
  status: DriverStatus;
  registeredAt: string;
}

export type RideStatus = 'searching' | 'accepted' | 'completed' | 'cancelled';

export interface RideRequest {
  id: string;
  area: string;
  pickupNote: string;
  passengerName: string;
  passengerPhone: string;
  createdAt: string;
  status: RideStatus;
  driverId?: string;
}

const DRIVERS_KEY = 'geo_drivers_v1';
const RIDES_KEY = 'geo_rides_v1';

export function loadDrivers(): Driver[] {
  try {
    const raw = localStorage.getItem(DRIVERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveDrivers(drivers: Driver[]): void {
  try {
    localStorage.setItem(DRIVERS_KEY, JSON.stringify(drivers));
  } catch { /* ignore */ }
}

export function loadRides(): RideRequest[] {
  try {
    const raw = localStorage.getItem(RIDES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveRides(rides: RideRequest[]): void {
  try {
    localStorage.setItem(RIDES_KEY, JSON.stringify(rides));
  } catch { /* ignore */ }
}

export function makeId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}
