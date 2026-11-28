import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  type Driver,
  type RideRequest,
  type RideStatus,
  loadDrivers,
  saveDrivers,
  loadRides,
  saveRides,
  makeId,
} from '@/data/drivers';

interface DriverContextValue {
  drivers: Driver[];
  rides: RideRequest[];
  registerDriver: (name: string, phone: string, area: string) => Driver;
  requestRide: (area: string, pickupNote: string, passengerName: string, passengerPhone: string) => RideRequest;
  updateRideStatus: (rideId: string, status: RideStatus, driverId?: string) => void;
  driversForArea: (area: string) => Driver[];
}

const DriverContext = createContext<DriverContextValue | null>(null);

export function DriverProvider({ children }: { children: ReactNode }) {
  const [drivers, setDrivers] = useState<Driver[]>(loadDrivers);
  const [rides, setRides] = useState<RideRequest[]>(loadRides);

  useEffect(() => { saveDrivers(drivers); }, [drivers]);
  useEffect(() => { saveRides(rides); }, [rides]);

  const registerDriver = useCallback((name: string, phone: string, area: string): Driver => {
    const driver: Driver = {
      id: makeId('drv'),
      name: name.trim(),
      phone: phone.trim(),
      area: area.trim(),
      status: 'pending',
      registeredAt: new Date().toISOString(),
    };
    setDrivers((prev) => [driver, ...prev]);
    return driver;
  }, []);

  const requestRide = useCallback(
    (area: string, pickupNote: string, passengerName: string, passengerPhone: string): RideRequest => {
      const ride: RideRequest = {
        id: makeId('ride'),
        area: area.trim(),
        pickupNote: pickupNote.trim(),
        passengerName: passengerName.trim(),
        passengerPhone: passengerPhone.trim(),
        createdAt: new Date().toISOString(),
        status: 'searching',
      };
      setRides((prev) => [ride, ...prev]);
      return ride;
    },
    [],
  );

  const updateRideStatus = useCallback((rideId: string, status: RideStatus, driverId?: string) => {
    setRides((prev) =>
      prev.map((r) => (r.id === rideId ? { ...r, status, driverId: driverId ?? r.driverId } : r)),
    );
  }, []);

  const driversForArea = useCallback(
    (area: string) => drivers.filter((d) => d.area === area && d.status === 'verified'),
    [drivers],
  );

  const value = useMemo(
    () => ({ drivers, rides, registerDriver, requestRide, updateRideStatus, driversForArea }),
    [drivers, rides, registerDriver, requestRide, updateRideStatus, driversForArea],
  );

  return <DriverContext.Provider value={value}>{children}</DriverContext.Provider>;
}

export function useDrivers(): DriverContextValue {
  const ctx = useContext(DriverContext);
  if (!ctx) throw new Error('useDrivers must be used within DriverProvider');
  return ctx;
}
