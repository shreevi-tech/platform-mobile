import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { tripService } from '../services/trip.service';
import { useTripStore } from '../stores/trip.store';
import type { TripCreateRequest } from '../types/trip';

export function useMyTrips(params?: { status?: string; page?: number; limit?: number }) {
  return useQuery({
    queryKey: ['my-trips', params],
    queryFn: () => tripService.getMyTrips(params),
  });
}

export function useActiveTrip() {
  const { setActiveTrip } = useTripStore();

  return useQuery({
    queryKey: ['active-trip'],
    queryFn: async () => {
      const trip = await tripService.getActiveTrip();
      setActiveTrip(trip);
      return trip;
    },
    refetchInterval: 30000,
  });
}

export function useTodayStats() {
  return useQuery({
    queryKey: ['today-stats'],
    queryFn: () => tripService.getTodayStats(),
  });
}

export function useTrip(id: string) {
  return useQuery({
    queryKey: ['trip', id],
    queryFn: () => tripService.getTripById(id),
    enabled: !!id,
  });
}

export function useAllTrips(params?: {
  status?: string;
  driverId?: string;
  vehicleId?: string;
  clientName?: string;
  page?: number;
}) {
  return useQuery({
    queryKey: ['all-trips', params],
    queryFn: () => tripService.getTrips(params),
  });
}

export function useCreateTrip() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: TripCreateRequest) => tripService.createTrip(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-trips'] });
      queryClient.invalidateQueries({ queryKey: ['active-trip'] });
      queryClient.invalidateQueries({ queryKey: ['today-stats'] });
    },
  });
}

export function useStartTrip() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => tripService.startTrip(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-trips'] });
      queryClient.invalidateQueries({ queryKey: ['active-trip'] });
      queryClient.invalidateQueries({ queryKey: ['today-stats'] });
    },
  });
}

export function useEndTrip() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => tripService.endTrip(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-trips'] });
      queryClient.invalidateQueries({ queryKey: ['active-trip'] });
      queryClient.invalidateQueries({ queryKey: ['today-stats'] });
    },
  });
}
