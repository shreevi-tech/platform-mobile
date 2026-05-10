import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from './api';
import type { GpsPoint } from '../types/api';

const BACKGROUND_LOCATION_TASK = 'background-location-task';
const GPS_QUEUE_KEY = 'gps_point_queue';

export const locationService = {
  async requestPermissions(): Promise<boolean> {
    const { status: foreground } = await Location.requestForegroundPermissionsAsync();
    if (foreground !== 'granted') return false;

    const { status: background } = await Location.requestBackgroundPermissionsAsync();
    return background === 'granted';
  },

  async startBackgroundTracking(tripId: string): Promise<void> {
    await AsyncStorage.setItem('active_trip_id', tripId);

    await Location.startLocationUpdatesAsync(BACKGROUND_LOCATION_TASK, {
      accuracy: Location.Accuracy.High,
      timeInterval: 10000,
      distanceInterval: 10,
      deferredUpdatesInterval: 10000,
      showsBackgroundLocationIndicator: true,
      foregroundService: {
        notificationTitle: 'Transporto - Trip Active',
        notificationBody: 'Tracking your trip location',
        notificationColor: '#0D2847',
      },
    });
  },

  async stopBackgroundTracking(): Promise<void> {
    const isTracking = await Location.hasStartedLocationUpdatesAsync(BACKGROUND_LOCATION_TASK);
    if (isTracking) {
      await Location.stopLocationUpdatesAsync(BACKGROUND_LOCATION_TASK);
    }
    await AsyncStorage.removeItem('active_trip_id');
    await locationService.flushGpsQueue();
  },

  async queueGpsPoint(point: GpsPoint): Promise<void> {
    const queue = await locationService.getGpsQueue();
    queue.push(point);
    await AsyncStorage.setItem(GPS_QUEUE_KEY, JSON.stringify(queue));
  },

  async getGpsQueue(): Promise<GpsPoint[]> {
    const raw = await AsyncStorage.getItem(GPS_QUEUE_KEY);
    return raw ? JSON.parse(raw) : [];
  },

  async flushGpsQueue(): Promise<void> {
    const tripId = await AsyncStorage.getItem('active_trip_id');
    const queue = await locationService.getGpsQueue();

    if (!tripId || queue.length === 0) return;

    try {
      await api.post(`/trips/${tripId}/gps-points`, { points: queue });
      await AsyncStorage.setItem(GPS_QUEUE_KEY, JSON.stringify([]));
    } catch {
      // Keep points in queue for next flush attempt
    }
  },

  async getCurrentLocation(): Promise<Location.LocationObject> {
    return Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });
  },
};

TaskManager.defineTask(BACKGROUND_LOCATION_TASK, async ({ data, error }) => {
  if (error) return;

  const typedData = data as { locations?: Location.LocationObject[] };
  if (!typedData.locations) return;

  for (const location of typedData.locations) {
    const point: GpsPoint = {
      lat: location.coords.latitude,
      lng: location.coords.longitude,
      speed: location.coords.speed ?? 0,
      timestamp: new Date(location.timestamp).toISOString(),
    };
    await locationService.queueGpsPoint(point);
  }

  const queue = await locationService.getGpsQueue();
  if (queue.length >= 3) {
    await locationService.flushGpsQueue();
  }
});
