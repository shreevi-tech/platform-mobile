import { useState, useEffect, useCallback } from 'react';
import * as Location from 'expo-location';
import { locationService } from '../services/location.service';
import { useTripStore } from '../stores/trip.store';

export function useLocation() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hasPermission, setHasPermission] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Location permission denied');
        return;
      }
      setHasPermission(true);
      const currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation);
    })();
  }, []);

  const refreshLocation = useCallback(async () => {
    try {
      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      setLocation(currentLocation);
      return currentLocation;
    } catch {
      setErrorMsg('Failed to get location');
      return null;
    }
  }, []);

  return { location, errorMsg, hasPermission, refreshLocation };
}

export function useTripTracking() {
  const { activeTrip, isTracking, startTracking, stopTracking } = useTripStore();

  const startTripTracking = useCallback(async (tripId: string) => {
    const granted = await locationService.requestPermissions();
    if (!granted) {
      throw new Error('Background location permission required');
    }
    await locationService.startBackgroundTracking(tripId);
  }, []);

  const stopTripTracking = useCallback(async () => {
    await locationService.stopBackgroundTracking();
    stopTracking();
  }, [stopTracking]);

  return {
    activeTrip,
    isTracking,
    startTracking,
    startTripTracking,
    stopTripTracking,
  };
}
