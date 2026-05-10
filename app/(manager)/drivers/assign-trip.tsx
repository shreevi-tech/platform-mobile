import React from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';
import { sizes } from '../../../theme/typography';
import { TripStartForm } from '../../../components/forms/TripStartForm';
import { useCreateTrip } from '../../../hooks/useTrip';

export default function AssignTripScreen() {
  const { driverId } = useLocalSearchParams<{ driverId: string }>();
  const router = useRouter();
  const createTrip = useCreateTrip();

  const handleSubmit = async (data: {
    clientName: string;
    pickupLocation: string;
    dropoffLocation: string;
  }) => {
    try {
      await createTrip.mutateAsync({
        vehicleId: '',
        driverId: driverId ?? '',
        ...data,
      });
      Alert.alert('Success', 'Trip assigned successfully', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch {
      Alert.alert('Error', 'Failed to assign trip');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>Assign Trip</Text>
        <View style={{ width: 24 }} />
      </View>

      <TripStartForm
        vehicleRegNumber="Auto-assigned"
        onSubmit={handleSubmit}
        loading={createTrip.isPending}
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
