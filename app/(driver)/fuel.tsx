import React from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import { FuelEntryForm } from '../../components/forms/FuelEntryForm';
import { fuelService } from '../../services/fuel.service';
import { useMyVehicle } from '../../hooks/useApi';

export default function FuelScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: vehicle } = useMyVehicle();

  const addFuel = useMutation({
    mutationFn: fuelService.addFuelEntry,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fuel-entries'] });
      Alert.alert('Success', 'Fuel entry saved', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    },
    onError: () => {
      Alert.alert('Error', 'Failed to save fuel entry');
    },
  });

  const handleSubmit = (data: {
    litres: number;
    amount: number;
    pricePerLitre: number;
    odometerReading?: number;
    stationName?: string;
  }) => {
    if (!vehicle) return;
    addFuel.mutate({
      vehicleId: vehicle.id,
      ...data,
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>Add Fuel</Text>
        <View style={{ width: 24 }} />
      </View>

      <FuelEntryForm onSubmit={handleSubmit} loading={addFuel.isPending} />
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
