import { create } from 'zustand';
import type { Trip, GpsPointRecord } from '../types/trip';

interface TripState {
  activeTrip: Trip | null;
  gpsPoints: GpsPointRecord[];
  isTracking: boolean;
  trackingStartTime: string | null;

  setActiveTrip: (trip: Trip | null) => void;
  addGpsPoint: (point: GpsPointRecord) => void;
  clearGpsPoints: () => void;
  setTracking: (isTracking: boolean) => void;
  startTracking: (trip: Trip) => void;
  stopTracking: () => void;
}

export const useTripStore = create<TripState>((set) => ({
  activeTrip: null,
  gpsPoints: [],
  isTracking: false,
  trackingStartTime: null,

  setActiveTrip: (trip) => set({ activeTrip: trip }),

  addGpsPoint: (point) =>
    set((state) => ({ gpsPoints: [...state.gpsPoints, point] })),

  clearGpsPoints: () => set({ gpsPoints: [] }),

  setTracking: (isTracking) => set({ isTracking }),

  startTracking: (trip) =>
    set({
      activeTrip: trip,
      isTracking: true,
      trackingStartTime: new Date().toISOString(),
      gpsPoints: [],
    }),

  stopTracking: () =>
    set({
      activeTrip: null,
      isTracking: false,
      trackingStartTime: null,
      gpsPoints: [],
    }),
}));
