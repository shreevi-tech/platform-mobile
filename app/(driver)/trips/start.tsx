import React from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';
import { sizes } from '../../../theme/typography';
import { TripStartForm } from '../../../components/forms/TripStartForm';
import { useMyVehicle } from '../../../hooks/useApi';
import { useCreateTrip, useStartTrip } from '../../../hooks/useTrip';
import { useTripTracking } from '../../../hooks/useLocation';
import { LoadingSpinner } from '../../../components/ui/LoadingSpinner';

export default function StartTripScreen() {
  const router = useRouter();
  const { data: vehicle, isLoading } = useMyVehicle();
  const createTrip = useCreateTrip();
  const startTrip = useStartTrip();
  const { startTracking, startTripTracking } = useTripTracking();

  const handleSubmit = async (data: {
    clientName: string;
    pickupLocation: string;
    dropoffLocation: string;
  }) => {
    if (!vehicle) return;

    try {
      const trip = await createTrip.mutateAsync({
        vehicleId: vehicle.id,
        clientName: data.clientName,
        pickupLocation: data.pickupLocation,
        dropoffLocation: data.dropoffLocation,
      });

      const started = await startTrip.mutateAsync(trip.id);
      startTracking(started);
      await startTripTracking(started.id);
      router.replace('/(driver)/trips/active');
    } catch {
      Alert.alert('Error', 'Failed to start trip. Please try again.');
    }
  };

  if (isLoading) {
    return <LoadingSpinner fullScreen message="Loading vehicle..." />;
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>Start New Trip</Text>
        <View style={{ width: 24 }} />
      </View>

      <TripStartForm
        vehicleRegNumber={vehicle?.registrationNumber ?? 'No Vehicle'}
        onSubmit={handleSubmit}
        loading={createTrip.isPending || startTrip.isPending}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  title: {
    fontSize: sizes.xl,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
