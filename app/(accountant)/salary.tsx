import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { useDrivers } from '../../hooks/useApi';
import { driverService } from '../../services/driver.service';
import type { DriverProfile } from '../../types/user';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function AccountantSalaryScreen() {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());
  const { data: drivers, isLoading } = useDrivers();
  const queryClient = useQueryClient();

  const processMutation = useMutation({
    mutationFn: ({ driverId }: { driverId: string }) =>
      driverService.processSalary(driverId, month, year),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['drivers'] });
      Alert.alert('Success', 'Salary processed');
    },
    onError: () => Alert.alert('Error', 'Failed to process salary'),
  });

  const markPaidMutation = useMutation({
    mutationFn: ({ driverId }: { driverId: string }) =>
      driverService.markSalaryPaid(driverId, month, year),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['drivers'] });
      Alert.alert('Success', 'Salary marked as paid');
    },
    onError: () => Alert.alert('Error', 'Failed to mark salary as paid'),
  });

  const goToPrev = () => {
    if (month === 1) { setMonth(12); setYear(year - 1); }
    else setMonth(month - 1);
  };

  const goToNext = () => {
    if (month === 12) { setMonth(1); setYear(year + 1); }
    else setMonth(month + 1);
  };

  const renderDriver = ({ item }: { item: DriverProfile }) => (
    <Card style={styles.driverCard}>
      <View style={styles.driverHeader}>
        <View>
          <Text style={styles.driverName}>{item.name}</Text>
          <Text style={styles.driverPhone}>{item.phone}</Text>
        </View>
        <Badge label="Pending" variant="warning" />
      </View>
      <View style={styles.actions}>
        <Button
          title="Process"
          onPress={() => processMutation.mutate({ driverId: item.id })}
          variant="outline"
          size="sm"
          loading={processMutation.isPending}
        />
        <Button
          title="Mark Paid"
          onPress={() => markPaidMutation.mutate({ driverId: item.id })}
          variant="secondary"
          size="sm"
          loading={markPaidMutation.isPending}
        />
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Salary</Text>
      </View>

      <View style={styles.monthNav}>
        <TouchableOpacity onPress={goToPrev}>
          <MaterialCommunityIcons name="chevron-left" size={28} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.monthText}>{MONTHS[month - 1]} {year}</Text>
        <TouchableOpacity onPress={goToNext}>
          <MaterialCommunityIcons name="chevron-right" size={28} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      {isLoading ? (
        <LoadingSpinner fullScreen />
      ) : (
        <FlatList
          data={drivers ?? []}
          keyExtractor={(item) => item.id}
          renderItem={renderDriver}
          contentContainerStyle={styles.list}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  title: {
    fontSize: sizes.xxl,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  monthNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xl,
    paddingVertical: spacing.sm,
  },
  monthText: {
    fontSize: sizes.lg,
    fontWeight: '600',
    color: colors.textPrimary,
    minWidth: 150,
    textAlign: 'center',
  },
  list: {
    padding: spacing.lg,
  },
  driverCard: {
    marginBottom: spacing.md,
  },
  driverHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  driverName: {
    fontSize: sizes.lg,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  driverPhone: {
    fontSize: sizes.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'flex-end',
  },
});
