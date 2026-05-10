import { useQuery } from '@tanstack/react-query';
import { vehicleService } from '../services/vehicle.service';
import { driverService } from '../services/driver.service';
import { fuelService } from '../services/fuel.service';

export function useVehicles() {
  return useQuery({
    queryKey: ['vehicles'],
    queryFn: () => vehicleService.getVehicles(),
  });
}

export function useVehicle(id: string) {
  return useQuery({
    queryKey: ['vehicle', id],
    queryFn: () => vehicleService.getVehicleById(id),
    enabled: !!id,
  });
}

export function useMyVehicle() {
  return useQuery({
    queryKey: ['my-vehicle'],
    queryFn: () => vehicleService.getMyVehicle(),
  });
}

export function useVehicleLocations() {
  return useQuery({
    queryKey: ['vehicle-locations'],
    queryFn: () => vehicleService.getAllVehicleLocations(),
    refetchInterval: 15000,
  });
}

export function useDrivers() {
  return useQuery({
    queryKey: ['drivers'],
    queryFn: () => driverService.getDrivers(),
  });
}

export function useDriver(id: string) {
  return useQuery({
    queryKey: ['driver', id],
    queryFn: () => driverService.getDriverById(id),
    enabled: !!id,
  });
}

export function useMyLedger(params?: { page?: number; limit?: number }) {
  return useQuery({
    queryKey: ['my-ledger', params],
    queryFn: () => driverService.getMyLedger(params),
  });
}

export function useDriverLedger(driverId: string, params?: { page?: number }) {
  return useQuery({
    queryKey: ['driver-ledger', driverId, params],
    queryFn: () => driverService.getLedger(driverId, params),
    enabled: !!driverId,
  });
}

export function useMySalary(month: number, year: number) {
  return useQuery({
    queryKey: ['my-salary', month, year],
    queryFn: () => driverService.getMySalary(month, year),
  });
}

export function useDocumentAlerts() {
  return useQuery({
    queryKey: ['document-alerts'],
    queryFn: () => driverService.getDocumentAlerts(),
  });
}

export function useMyDocumentAlerts() {
  return useQuery({
    queryKey: ['my-document-alerts'],
    queryFn: () => driverService.getMyDocumentAlerts(),
  });
}

export function useFuelEntries(params?: {
  driverId?: string;
  vehicleId?: string;
  page?: number;
}) {
  return useQuery({
    queryKey: ['fuel-entries', params],
    queryFn: () => fuelService.getFuelEntries(params),
  });
}
